const BASE_URL = "https://mixo-fe-backend-task.vercel.app";

async function request(url) {
  const res = await fetch(url);

  if (!res.ok) {
    const error = await res.json();
    throw error;
  }

  return res.json();
}

export const getCampaigns = () =>
  request(`${BASE_URL}/campaigns`);

export const getCampaignById = (id) =>
  request(`${BASE_URL}/campaigns/${id}`);

export const getInsights = () =>
  request(`${BASE_URL}/campaigns/insights`);

export const getCampaignInsights = (id) =>
  request(`${BASE_URL}/campaigns/${id}/insights`);

export const getCampaignStreamUrl = (id) =>
  `${BASE_URL}/campaigns/${id}/insights/stream`;
