const express = require("express");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
require("dotenv").config();
const cloudinary = require("cloudinary").v2;
const { CLIENT_DATA } = require("./clients.js");

const app = express();
const port = 3001;

// --- Configuração do Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// --- Configuração do Cloudinary ---
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- Funções da API da Meta ---
const API_VERSION = "v23.0";
const GRAPH_API_URL = `https://graph.facebook.com/${API_VERSION}`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// --- UPLOAD OTIMIZADO E COM CORTE AUTOMÁTICO PARA O CLOUDINARY ---
const uploadToCloudinary = (file, format) => {
  console.log(
    `  (Real) Fazendo upload de ${file.originalname} para o Cloudinary...`
  );
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "auto" },
      (error, result) => {
        if (error) {
          console.error("  (Real) Erro no upload para o Cloudinary:", error);
          reject(error);
        } else {
          // CORREÇÃO: Define as opções de transformação com base no formato do post
          let transformationOptions = {
            fetch_format: "jpg", // Força o formato JPG, que é mais compatível
            quality: "auto", // Otimiza a qualidade
          };

          if (format === "story") {
            // Para stories, corta a imagem para 9:16
            transformationOptions = {
              ...transformationOptions,
              aspect_ratio: "9:16",
              crop: "fill",
              gravity: "auto",
            };
          } else {
            // Para Feed e Carrossel, corta a imagem para 1:1 (quadrado)
            transformationOptions = {
              ...transformationOptions,
              aspect_ratio: "1:1",
              crop: "fill",
              gravity: "auto",
            };
          }

          const optimizedUrl = cloudinary.url(
            result.public_id,
            transformationOptions
          );
          console.log(
            `  (Real) Upload bem-sucedido. URL Otimizada e Cortada: ${optimizedUrl}`
          );
          resolve(optimizedUrl); // Retorna a URL já transformada
        }
      }
    );
    uploadStream.end(file.buffer);
  });
};

// --- LÓGICA DE PUBLICAÇÃO ---

const getPageAccessToken = async (client) => {
  console.log(`  Buscando Token de Acesso para a Página: ${client.name}`);
  const response = await axios.get(`${GRAPH_API_URL}/${client.id}`, {
    params: {
      fields: "access_token",
      access_token: client.access_token,
    },
  });
  return response.data.access_token;
};

const publishToFacebook = async (client, caption, files) => {
  console.log(`[${client.name}] Iniciando publicação para FACEBOOK`);
  const pageAccessToken = await getPageAccessToken(client);
  const facebookPageId = client.id;

  if (files.length === 1) {
    // FLUXO DE IMAGEM ÚNICA
    console.log(`  Publicando imagem única...`);
    const publicUrl = await uploadToCloudinary(files[0], "feed"); // Passa o formato 'feed'
    const publishUrl = `${GRAPH_API_URL}/${facebookPageId}/photos`;
    const response = await axios.post(publishUrl, null, {
      params: {
        url: publicUrl,
        caption: caption,
        access_token: pageAccessToken,
      },
    });
    console.log(
      `[${client.name}] SUCESSO! Mídia publicada no Facebook com o ID: ${response.data.id}`
    );
  } else {
    // FLUXO DE CARROSSEL
    console.log(`  Publicando carrossel com ${files.length} imagens...`);
    const attachedMedia = [];
    for (const file of files) {
      const publicUrl = await uploadToCloudinary(file, "feed"); // Passa o formato 'feed'
      const uploadUrl = `${GRAPH_API_URL}/${facebookPageId}/photos`;
      const response = await axios.post(uploadUrl, null, {
        params: {
          url: publicUrl,
          published: false,
          access_token: pageAccessToken,
        },
      });
      attachedMedia.push({ media_fbid: response.data.id });
      console.log(`  Foto não publicada enviada com ID: ${response.data.id}`);
    }

    console.log(`  Criando post no feed com as mídias anexadas...`);
    const feedUrl = `${GRAPH_API_URL}/${facebookPageId}/feed`;
    const feedResponse = await axios.post(feedUrl, null, {
      params: {
        message: caption,
        attached_media: JSON.stringify(attachedMedia),
        access_token: pageAccessToken,
      },
    });
    console.log(
      `[${client.name}] SUCESSO! Carrossel publicado no Facebook com o ID: ${feedResponse.data.id}`
    );
  }
};

const publishToInstagram = async (client, format, caption, files) => {
  console.log(`[${client.name}] Iniciando publicação para INSTAGRAM`);
  const userAccessToken = client.access_token;
  const facebookPageId = client.id;

  const igResponse = await axios.get(`${GRAPH_API_URL}/${facebookPageId}`, {
    params: {
      fields: "instagram_business_account",
      access_token: userAccessToken,
    },
  });
  if (!igResponse.data.instagram_business_account) {
    throw new Error(
      `A página ${client.name} não está conectada a uma conta do Instagram.`
    );
  }
  const instagramAccountId = igResponse.data.instagram_business_account.id;
  const pageAccessToken = await getPageAccessToken(client);

  let creationId;
  const isVideo = files[0].mimetype.startsWith("video");

  if (isVideo) {
    const containerUrl = `${GRAPH_API_URL}/${instagramAccountId}/media`;
    const containerResponse = await axios.post(containerUrl, null, {
      params: {
        media_type: "REELS",
        upload_type: "resumable",
        access_token: pageAccessToken,
        caption: caption,
      },
    });
    creationId = containerResponse.data.id;
    await axios.post(containerResponse.data.uri, files[0].buffer, {
      headers: {
        Authorization: `OAuth ${pageAccessToken}`,
        offset: "0",
        file_size: files[0].size,
      },
    });
  } else {
    const itemContainerIds = [];
    for (const file of files) {
      const publicUrl = await uploadToCloudinary(file, format); // Passa o formato (feed ou story)
      const itemUrl = `${GRAPH_API_URL}/${instagramAccountId}/media`;
      const itemResponse = await axios.post(itemUrl, null, {
        params: {
          image_url: publicUrl,
          is_carousel_item: files.length > 1,
          access_token: pageAccessToken,
        },
      });
      itemContainerIds.push(itemResponse.data.id);
    }
    if (files.length > 1) {
      const carouselUrl = `${GRAPH_API_URL}/${instagramAccountId}/media`;
      const carouselResponse = await axios.post(carouselUrl, null, {
        params: {
          media_type: "CAROUSEL",
          children: itemContainerIds.join(","),
          caption: caption,
          access_token: pageAccessToken,
        },
      });
      creationId = carouselResponse.data.id;
    } else {
      creationId = itemContainerIds[0];
      await axios.post(`${GRAPH_API_URL}/${creationId}`, null, {
        params: { caption: caption, access_token: pageAccessToken },
      });
    }
  }

  let status = "";
  for (let i = 0; i < 20; i++) {
    const statusResponse = await axios.get(`${GRAPH_API_URL}/${creationId}`, {
      params: { fields: "status_code", access_token: pageAccessToken },
    });
    status = statusResponse.data.status_code;
    console.log(`  Status atual: ${status}`);
    if (status === "FINISHED") break;
    if (status === "ERROR")
      throw new Error("Processamento do contêiner falhou.");
    await sleep(5000);
  }
  if (status !== "FINISHED")
    throw new Error("O contêiner não finalizou a tempo.");

  const publishUrl = `${GRAPH_API_URL}/${instagramAccountId}/media_publish`;
  const publishResponse = await axios.post(publishUrl, null, {
    params: { creation_id: creationId, access_token: pageAccessToken },
  });
  console.log(
    `[${client.name}] SUCESSO! Mídia publicada no Instagram com o ID: ${publishResponse.data.id}`
  );
};

// --- Rota Principal da API ---
app.post("/api/publish", upload.array("mediaFiles"), async (req, res) => {
  try {
    const { selectedClients, selectedPlatforms, postFormats, caption } =
      req.body;
    const files = req.files;
    const clients = JSON.parse(selectedClients);
    const platforms = JSON.parse(selectedPlatforms);
    const formats = JSON.parse(postFormats);

    console.log("\n\n--- NOVA REQUISIÇÃO RECEBIDA ---");
    if (!files || files.length === 0) {
      return res
        .status(400)
        .json({ message: "Nenhum arquivo de mídia recebido." });
    }

    for (const client of clients) {
      const clientWithToken = CLIENT_DATA.find((c) => c.id === client.id);
      if (!clientWithToken) continue;

      for (const platform of platforms) {
        const format = formats[platform];
        if (platform === "instagram") {
          await publishToInstagram(clientWithToken, format, caption, files);
        } else if (platform === "facebook") {
          await publishToFacebook(clientWithToken, caption, files);
        }
      }
    }
    res
      .status(200)
      .json({ message: "Processo concluído! Verifique os logs do servidor." });
  } catch (error) {
    const errorMessage = error.response
      ? JSON.stringify(error.response.data.error)
      : error.message;
    console.error("Erro na rota /api/publish:", errorMessage);
    res
      .status(500)
      .json({ message: "Ocorreu um erro no servidor.", error: errorMessage });
  }
});

app.listen(port, () => {
  console.log(
    `🚀 Backend REAL e FUNCIONAL rodando em http://localhost:${port}`
  );
});
