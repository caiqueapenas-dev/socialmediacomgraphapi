// Este arquivo armazena os dados sensíveis dos clientes no backend.
// O frontend apenas envia o ID do cliente, e o backend busca o token correspondente aqui.

const CLIENT_DATA = [
  {
    id: "768337943019641",
    name: "Clínica Otto+",
    access_token:
      "EAASCiZBZBPmPgBPGwqVGZBDKZBiMYIZA6Nd6DmLJl3Yw0LRHXUMhuJKzsCmPyE2Qz5hwdilk7ukHbWC9JEkeP3wzZA4Okwkt3r4XUjeZBzbDG37UiUWHpvBtr5J1RVxUJaQbVXKdIewuatSkz3gMY8vprChLjquRXWbVndwpsemRKIZCu1kqhZASnP4pqHoCOzOvpjgRr10YxKUQX3WmLlTz0",
  },
  {
    id: "511600935380953",
    name: "Clean Saúde Rio Real",
    access_token:
      "EAASCiZBZBPmPgBPJh3kCmiTYS0Bg7sJSl0zonC14rjkySlk6Ob7HX7s9ddzOQZAi8m40ZCZCvbiJCwElOOJPSC7udkrp7KTULl1eOh7na1UIuZAy8jj1bwOZCnzLnn8pMqnMSHHeLIN7YgZCuFzy3p0rQJ7X3KAxYZCpGksXGPOBQB0RNE5BVcXBKj71VqZAG6WPqVZABRZCC9kz63V5V1eRftBj",
  },
  {
    id: "401347113060769",
    name: "Clínica Gama - Ribeira do Pombal",
    access_token:
      "EAASCiZBZBPmPgBPL3D5XBzYXX6C0a5OAGW9StT4JS8ag6bCIK4l5FcvEpGC1zIml7L4zVhIZBGV2VjzGv3rv9k94IfHtvGmrpL9JnLTusVEhp15XcoZAA5o8RQIZCC1xeNOedFKOZATGEYQm2t003jv8vinRTlXGzWX9odP4ZCeXodHv6FOHkWO8cz4gUpKW3ug6oUjF734qzJSqfq7j5BB",
  },
  {
    id: "301561133034232",
    name: "Centro Médico Bressan Bonfim",
    access_token:
      "EAASCiZBZBPmPgBPO2JyRbyaSxYMLHpfefu5QmW57mLrOwlZCOCZBPI6bZAJPpWoynihHoTUALXgwS1IV0al5aMyriks5LBQjF0E3HtwZB4yNl8IosTere7Lix8ZATqklIb7v6xTlxZCIY3XOi6ftCnkKLB5Wfj71w10px1ii95I9Xg8buMa7FCKDoPJBcebVSyGnuVhCSx23707SC6YNgWmU",
  },
  {
    id: "140860502443681",
    name: "Dr. Bressan Bonfim",
    access_token:
      "EAASCiZBZBPmPgBPPGXLicXlyQtY0u8VDixgiu1zZBZAK1oj6GPhHfdP2euYdzYR0ZCPV15EZBfdTehJaaZACvdbDcvZBswCAW35zJVkdJCZBp3aUamJeaZCZAe5tJkZCRNJ6CxQomhj6YqAgawORnGPkpa2GJyCiYClEpc6l7ig2vcxN1wBXZAfr9ZCyAcgE70zasuT74eSBxx44TdqXHfHm0o570ZD",
  },
  {
    id: "102986028799656",
    name: "Carlos Henrique Silva",
    access_token:
      "EAASCiZBZBPmPgBPMSDBXx4uswafDB7waO8SF7BzvwgXHsqSCTzyuAxZB4A1Dxv9Ie37ul8V5nh6hvoZCq6PURooD8NBt5Rp2D4zAEk1DTc1L9p2tUhYDqlnoydZCZB7sPACW6ZAyYNGJNuCpl1sbXK6HaEYftTRAPTCJEjoiFaKFSCHgN6clJB2FBZCltP44OLZAm91xZAcfLDNGZC52BhZADqAZD",
  },
  {
    id: "338921743423931",
    name: "Clean Saúde Esplanada",
    access_token:
      "EAASCiZBZBPmPgBPKBJwprDVk8yzWOkjrLWq7403XbvjXM7EFTqGymKKsSk4zZAZAC83cbjR4IIX7zPkV80BznRTYCayFB1FgFTZCBt9vJCT2CZBz9PWLxqhjRAzc8rSrPIZB0NI9avCCw5aIDGFZA7ZCKlcWTkJtyMzjJzpBDcsaAfLPK80NsiDB7RDdKSVeBiTcaDRaOZC8v5M2ZCUZBV9nYm2Y",
  },
];

module.exports = { CLIENT_DATA };
