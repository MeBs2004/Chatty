import { api } from "./api";

export async function getMessages(chatId, { limit = 50 } = {}) {
  const { data } = await api.get(`/messages/${chatId}`, { params: { limit } });
  return data;
}

export async function searchMessages(chatId, { q, limit = 50 } = {}) {
  const { data } = await api.get(`/messages/${chatId}`, { params: { q, limit } });
  return data;
}

export async function sendMessage(payload) {
  const { data } = await api.post("/messages", payload);
  return data;
}

export async function markRead(chatId) {
  const { data } = await api.post(`/messages/${chatId}/read`);
  return data;
}

export async function editMessage(id, payload) {
  const { data } = await api.patch(`/messages/by-id/${id}`, payload);
  return data;
}

export async function deleteMessage(id) {
  const { data } = await api.delete(`/messages/by-id/${id}`);
  return data;
}

export async function reactToMessage(id, payload) {
  const { data } = await api.post(`/messages/by-id/${id}/reactions`, payload);
  return data;
}

