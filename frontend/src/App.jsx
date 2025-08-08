import React, { useState, useEffect, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import ReactCrop, { centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

// --- Ícones ---
const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);
const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);
const FeedIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="3" y1="9" x2="21" y2="9"></line>
    <line x1="9" y1="21" x2="9" y2="9"></line>
  </svg>
);
const ReelsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.934a.5.5 0 0 0-.777-.416L16 11"></path>
    <rect x="2" y="7" width="14" height="10" rx="2" ry="2"></rect>
  </svg>
);
const StoryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="6"></circle>
    <circle cx="12" cy="12" r="2"></circle>
  </svg>
);
const UploadIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);
const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);
const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);
const CheckCircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);
const XCircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);
const ChevronLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);
const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

// --- DADOS DOS CLIENTES ---
const ALL_CLIENTS = [
  {
    id: "768337943019641",
    name: "Clínica Otto+",
    category: "Otorrinolaringologista",
  },
  {
    id: "511600935380953",
    name: "Clean Saúde Rio Real",
    category: "Laboratório médico",
  },
  { id: "401347113060769", name: "Clínica Gama", category: "Medicina e saúde" },
  {
    id: "301561133034232",
    name: "Centro Médico Bressan",
    category: "Medicina e saúde",
  },
  {
    id: "140860502443681",
    name: "Dr. Bressan Bonfim",
    category: "Medicina e saúde",
  },
  {
    id: "102986028799656",
    name: "Carlos Henrique Silva",
    category: "Publicidade/marketing",
  },
  {
    id: "338921743423931",
    name: "Clean Saúde Esplanada",
    category: "Centro médico",
  },
];

// --- COMPONENTE DE CORTE DE IMAGEM (MODAL) ---
function ImageCropper({ mediaFile, onSave, onCancel }) {
  const [crop, setCrop] = useState();
  const [aspect, setAspect] = useState(1);
  const imgRef = useRef(null);

  // CORREÇÃO 1: useEffect para recalcular o corte quando a proporção muda
  useEffect(() => {
    if (imgRef.current) {
      const { width, height } = imgRef.current;
      const newCrop = centerCrop(
        makeAspectCrop({ unit: "%", width: 90 }, aspect, width, height),
        width,
        height
      );
      setCrop(newCrop);
    }
  }, [aspect]);

  function onImageLoad(e) {
    const { width, height } = e.currentTarget;
    const newCrop = centerCrop(
      makeAspectCrop({ unit: "%", width: 90 }, aspect, width, height),
      width,
      height
    );
    setCrop(newCrop);
  }

  async function handleSaveCrop() {
    if (!crop || !imgRef.current) return;

    const canvas = document.createElement("canvas");
    const scaleX = imgRef.current.naturalWidth / imgRef.current.width;
    const scaleY = imgRef.current.naturalHeight / imgRef.current.height;

    canvas.width = Math.floor(crop.width * scaleX);
    canvas.height = Math.floor(crop.height * scaleY);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(
      imgRef.current,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      canvas.width,
      canvas.height
    );

    canvas.toBlob((blob) => {
      if (!blob) return;
      const croppedFile = new File([blob], mediaFile.file.name, {
        type: "image/jpeg",
      });
      onSave(croppedFile);
    }, "image/jpeg");
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      {/* CORREÇÃO 1: Fundo escuro para o modal */}
      <div className="bg-gray-800 text-white p-6 rounded-lg max-w-2xl w-full">
        <h3 className="text-xl font-bold mb-4">Editar Imagem</h3>
        <div className="flex justify-center space-x-2 mb-4">
          <button
            onClick={() => setAspect(1)}
            className={`px-3 py-1 rounded ${
              aspect === 1
                ? "bg-blue-500 text-white"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            1:1 (Quadrado)
          </button>
          <button
            onClick={() => setAspect(4 / 5)}
            className={`px-3 py-1 rounded ${
              aspect === 4 / 5
                ? "bg-blue-500 text-white"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            4:5 (Retrato)
          </button>
          <button
            onClick={() => setAspect(9 / 16)}
            className={`px-3 py-1 rounded ${
              aspect === 9 / 16
                ? "bg-blue-500 text-white"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            9:16 (Story)
          </button>
        </div>
        <div className="bg-black">
          <ReactCrop crop={crop} onChange={(c) => setCrop(c)} aspect={aspect}>
            <img
              ref={imgRef}
              src={mediaFile.preview}
              onLoad={onImageLoad}
              alt="Crop preview"
              style={{ maxHeight: "60vh" }}
            />
          </ReactCrop>
        </div>
        <div className="flex justify-end space-x-4 mt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded bg-gray-500 hover:bg-gray-600"
          >
            Cancelar
          </button>
          <button
            onClick={handleSaveCrop}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}

const App = () => {
  // --- ESTADOS ---
  const [selectedClients, setSelectedClients] = useState([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState(["instagram"]);
  const [postFormats, setPostFormats] = useState({
    instagram: "feed",
    facebook: "feed",
  });
  const [caption, setCaption] = useState("");
  const [mediaFiles, setMediaFiles] = useState([]);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [logs, setLogs] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [editingMedia, setEditingMedia] = useState(null);
  const BACKEND_URL = "http://localhost:3001";

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const day = now.getDate().toString().padStart(2, "0");
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    setScheduleDate(`${year}-${month}-${day}`);
    setScheduleTime(`${hours}:${minutes}`);
  }, []);

  // --- FUNÇÕES DE LÓGICA ---
  const addLog = (message, type = "info") => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prevLogs) => [{ timestamp, message, type }, ...prevLogs]);
  };

  const handleClientSelection = (clientId) => {
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handlePlatformSelection = (platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handleFormatSelection = (platform, format) => {
    setPostFormats((prev) => ({ ...prev, [platform]: format }));
    setMediaFiles([]);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newMediaFiles = files.map((file) => ({
      id: `${file.name}-${Date.now()}`,
      file: file,
      preview: URL.createObjectURL(file),
    }));
    setMediaFiles((prev) => [...prev, ...newMediaFiles]);
  };

  const handleRemoveFile = (idToRemove) => {
    setMediaFiles((prev) => prev.filter((media) => media.id !== idToRemove));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(mediaFiles);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setMediaFiles(items);
  };

  const handleSaveCroppedImage = (croppedFile) => {
    const newPreview = URL.createObjectURL(croppedFile);
    setMediaFiles((prev) =>
      prev.map((mf) =>
        mf.id === editingMedia.id
          ? { ...mf, file: croppedFile, preview: newPreview }
          : mf
      )
    );
    setEditingMedia(null);
  };

  // --- LÓGICA DE PUBLICAÇÃO ---
  const executePublishingFlow = async (isScheduled) => {
    if (selectedClients.length === 0) {
      addLog("Selecione pelo menos um cliente.", "error");
      return;
    }
    if (selectedPlatforms.length === 0) {
      addLog("Selecione pelo menos uma plataforma.", "error");
      return;
    }
    if (mediaFiles.length === 0) {
      addLog("Adicione pelo menos um arquivo de mídia.", "error");
      return;
    }
    if (isScheduled && (!scheduleDate || !scheduleTime)) {
      addLog("Defina a data e a hora do agendamento.", "error");
      return;
    }

    setIsProcessing(true);
    addLog("Enviando dados para o servidor...", "info");

    const formData = new FormData();
    mediaFiles.forEach((media) => {
      formData.append("mediaFiles", media.file);
    });

    const clientsData = ALL_CLIENTS.filter((c) =>
      selectedClients.includes(c.id)
    );
    formData.append("selectedClients", JSON.stringify(clientsData));
    formData.append("selectedPlatforms", JSON.stringify(selectedPlatforms));
    formData.append("postFormats", JSON.stringify(postFormats));
    formData.append("caption", caption);
    formData.append("isScheduled", isScheduled);
    formData.append("scheduleDate", scheduleDate);
    formData.append("scheduleTime", scheduleTime);

    try {
      const response = await fetch(`${BACKEND_URL}/api/publish`, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Erro desconhecido no servidor.");
      addLog(result.message, "success");
    } catch (error) {
      addLog(`Falha na comunicação com o servidor: ${error.message}`, "error");
    } finally {
      setIsProcessing(false);
    }
  };

  // --- RENDERIZAÇÃO ---
  const getPostTypeDetails = (format) => {
    switch (format) {
      case "feed":
        return {
          name: "Feed",
          icon: <FeedIcon />,
          accepts: "image/jpeg, image/png, video/mp4",
          multiple: true,
          note: "Até 10 imagens para carrossel ou 1 vídeo.",
        };
      case "reels":
        return {
          name: "Reels",
          icon: <ReelsIcon />,
          accepts: "video/mp4",
          multiple: false,
          note: "Apenas 1 vídeo.",
        };
      case "story":
        return {
          name: "Story",
          icon: <StoryIcon />,
          accepts: "image/jpeg, image/png, video/mp4",
          multiple: false,
          note: "Apenas 1 imagem ou vídeo.",
        };
      default:
        return {};
    }
  };

  return (
    <>
      {editingMedia && (
        <ImageCropper
          mediaFile={editingMedia}
          onSave={handleSaveCroppedImage}
          onCancel={() => setEditingMedia(null)}
        />
      )}
      <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
        <div className="container mx-auto p-4 lg:p-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">
              Gerenciador de Mídias
            </h1>
            <p className="text-gray-600">
              Agende suas publicações para Instagram e Facebook.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Seleção de Clientes */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  1. Selecione os Perfis
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-72 overflow-y-auto pr-2">
                  {ALL_CLIENTS.map((client) => (
                    <div
                      key={client.id}
                      onClick={() => handleClientSelection(client.id)}
                      className={`p-4 rounded-lg cursor-pointer border-2 transition-all duration-200 ${
                        selectedClients.includes(client.id)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-white hover:border-blue-400"
                      }`}
                    >
                      <div className="flex items-center">
                        {selectedClients.includes(client.id) && (
                          <CheckCircleIcon className="text-blue-500 mr-3 flex-shrink-0" />
                        )}
                        <div>
                          <p className="font-bold text-gray-900">
                            {client.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {client.category}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Criação do Post */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  2. Crie sua Publicação
                </h2>
                {/* Plataformas e Formatos */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plataformas
                  </label>
                  <div className="flex space-x-2">
                    {["instagram", "facebook"].map((p) => (
                      <button
                        key={p}
                        onClick={() => handlePlatformSelection(p)}
                        className={`w-full flex items-center justify-center p-3 rounded-lg border-2 transition-all ${
                          selectedPlatforms.includes(p)
                            ? "bg-blue-500 text-white border-blue-500"
                            : "bg-gray-100 hover:border-gray-400"
                        }`}
                      >
                        {p === "instagram" ? (
                          <InstagramIcon />
                        ) : (
                          <FacebookIcon />
                        )}
                        <span className="ml-2 capitalize">{p}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {selectedPlatforms.length > 0 && (
                  <div className="space-y-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    {selectedPlatforms.map((platform) => (
                      <div key={platform}>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Formato para{" "}
                          <span className="capitalize font-bold">
                            {platform}
                          </span>
                        </label>
                        <div className="flex space-x-2">
                          {["feed", "reels", "story"].map((t) => (
                            <button
                              key={t}
                              onClick={() => handleFormatSelection(platform, t)}
                              className={`w-full flex items-center justify-center p-2 rounded-lg border-2 transition-all text-sm ${
                                postFormats[platform] === t
                                  ? "bg-blue-500 text-white border-blue-500"
                                  : "bg-white hover:border-gray-400"
                              }`}
                            >
                              {getPostTypeDetails(t).icon}
                              <span className="ml-2 capitalize">{t}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {/* Legenda e Mídia */}
                <div className="mb-6">
                  <label
                    htmlFor="caption"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Legenda
                  </label>
                  <textarea
                    id="caption"
                    rows="6"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Escreva sua legenda aqui..."
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mídia
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                    <div className="text-center">
                      <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="mt-4 flex text-sm leading-6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-white font-semibold text-blue-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-600 focus-within:ring-offset-2 hover:text-blue-500"
                        >
                          <span>Adicionar arquivos</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                            onChange={handleFileChange}
                            multiple={
                              getPostTypeDetails(
                                postFormats[selectedPlatforms[0]] || "feed"
                              ).multiple
                            }
                          />
                        </label>
                      </div>
                      <p className="text-xs leading-5 text-gray-600">
                        {
                          getPostTypeDetails(
                            postFormats[selectedPlatforms[0]] || "feed"
                          ).note
                        }
                      </p>
                    </div>
                  </div>
                  {/* Drag and Drop Thumbnails */}
                  {mediaFiles.length > 0 && (
                    <DragDropContext onDragEnd={onDragEnd}>
                      <Droppable
                        droppableId="thumbnails"
                        direction="horizontal"
                      >
                        {(provided) => (
                          <div
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                            className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4"
                          >
                            {mediaFiles.map((media, index) => (
                              <Draggable
                                key={media.id}
                                draggableId={media.id}
                                index={index}
                              >
                                {(provided) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    className="relative group"
                                  >
                                    <span className="absolute top-1 left-1 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center z-10">
                                      {index + 1}
                                    </span>
                                    <div className="absolute top-1 right-1 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                      <button
                                        onClick={() =>
                                          handleRemoveFile(media.id)
                                        }
                                        className="bg-red-500 text-white rounded-full p-1"
                                      >
                                        <XCircleIcon />
                                      </button>
                                      <button
                                        onClick={() => setEditingMedia(media)}
                                        className="bg-blue-500 text-white rounded-full p-1"
                                      >
                                        <EditIcon />
                                      </button>
                                    </div>
                                    <img
                                      src={media.preview}
                                      alt={`Preview ${media.file.name}`}
                                      className="w-full h-24 object-cover rounded-md"
                                    />
                                  </div>
                                )}
                              </Draggable>
                            ))}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </DragDropContext>
                  )}
                </div>
              </div>
            </div>

            {/* Coluna de Ações e Preview */}
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-xl shadow-md sticky top-8">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  3. Ação
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label
                      htmlFor="schedule-date"
                      className="flex items-center text-sm font-medium text-gray-700 mb-2"
                    >
                      <CalendarIcon className="mr-2 h-5 w-5 text-gray-500" />{" "}
                      Data
                    </label>
                    <input
                      type="date"
                      id="schedule-date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="schedule-time"
                      className="flex items-center text-sm font-medium text-gray-700 mb-2"
                    >
                      <ClockIcon className="mr-2 h-5 w-5 text-gray-500" /> Hora
                    </label>
                    <input
                      type="time"
                      id="schedule-time"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-3">
                  <button
                    onClick={() => executePublishingFlow(false)}
                    disabled={isProcessing}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? "Processando..." : "Publicar Agora"}
                  </button>
                  <button
                    onClick={() => executePublishingFlow(true)}
                    disabled={isProcessing}
                    className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? "Processando..." : "Agendar Publicação"}
                  </button>
                </div>
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-2 border-t pt-4">
                    Preview Rápido
                  </h3>
                  <div className="w-full max-w-sm mx-auto bg-gray-50 p-3 rounded-lg border">
                    <div className="flex items-center mb-3">
                      {selectedPlatforms.includes("instagram") ? (
                        <InstagramIcon />
                      ) : (
                        <FacebookIcon />
                      )}
                      <span className="ml-2 font-bold">
                        {selectedClients.length > 0
                          ? ALL_CLIENTS.find((c) => c.id === selectedClients[0])
                              ?.name
                          : "Nome do Perfil"}
                      </span>
                    </div>
                    <div className="bg-gray-200 aspect-square w-full rounded-md flex items-center justify-center relative">
                      {mediaFiles.length > 0 ? (
                        <>
                          <img
                            src={mediaFiles[previewIndex].preview}
                            alt="Preview"
                            className="w-full h-full object-cover rounded-md"
                          />
                          {mediaFiles.length > 1 && (
                            <>
                              <button
                                onClick={() =>
                                  setPreviewIndex(
                                    (p) =>
                                      (p - 1 + mediaFiles.length) %
                                      mediaFiles.length
                                  )
                                }
                                className="absolute left-2 bg-black bg-opacity-50 text-white p-1 rounded-full"
                              >
                                <ChevronLeftIcon />
                              </button>
                              <button
                                onClick={() =>
                                  setPreviewIndex(
                                    (p) => (p + 1) % mediaFiles.length
                                  )
                                }
                                className="absolute right-2 bg-black bg-opacity-50 text-white p-1 rounded-full"
                              >
                                <ChevronRightIcon />
                              </button>
                            </>
                          )}
                        </>
                      ) : (
                        <span className="text-gray-500 text-sm p-2">
                          Sua mídia aqui
                        </span>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-sm whitespace-pre-wrap">
                        <span className="font-bold">
                          {selectedClients.length > 0
                            ? ALL_CLIENTS.find(
                                (c) => c.id === selectedClients[0]
                              )?.name
                            : "Nome do Perfil"}
                        </span>{" "}
                        {caption || "Sua legenda..."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Logs */}
          <div className="bg-gray-900 text-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-3 text-white">
              Logs do Frontend
            </h2>
            <div className="h-60 overflow-y-auto font-mono text-sm space-y-2 pr-2">
              {logs.length === 0 && (
                <p className="text-gray-400">Aguardando ações...</p>
              )}
              {logs.map((log, index) => (
                <div
                  key={index}
                  className={`flex items-start ${
                    log.type === "error"
                      ? "text-red-400"
                      : log.type === "success"
                      ? "text-green-400"
                      : log.type === "title"
                      ? "text-blue-300 font-bold mt-4"
                      : "text-gray-300"
                  }`}
                >
                  <span className="mr-2 text-gray-500">{log.timestamp}</span>
                  <span className="flex-1">{log.message}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700">
              <p className="text-sm text-yellow-400">
                <strong>Atenção:</strong> Os logs detalhados do processo de
                publicação agora aparecem no terminal onde o servidor backend
                está rodando.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
