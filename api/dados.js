// Este é o código da sua API Serverless no Vercel (arquivo: /api/dados.js)

export default async function handler(request, response) {
  // A URL do Google Drive com os seus dados
  const API_URL = 'https://drive.google.com/uc?export=download&id=17bkV1yObBg8yU096LVJiAg2gevrbYcAN';

  try {
    // 1. O servidor da Vercel busca os dados no Google Drive
    const fetchResponse = await fetch(API_URL);

    if (!fetchResponse.ok) {
      throw new Error(`Erro na rede ao buscar dados do Google Drive: ${fetchResponse.statusText}`);
    }

    const data = await fetchResponse.json();

    // 2. Adiciona cabeçalhos para garantir que o CORS não seja um problema no futuro
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'GET');
    response.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate'); // Cache de 60 segundos

    // 3. O servidor envia os dados para o seu dashboard
    return response.status(200).json(data);

  } catch (error) {
    console.error("Erro na função da API:", error);
    return response.status(500).json({ error: 'Falha ao buscar os dados do Google Drive.' });
  }
}
