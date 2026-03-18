import { api } from "./api";

export async function listChats() {
  const { data } = await api.get("/chats");
  return data;
}

export async function createChat(payload) {
  const { data } = await api.post("/chats", payload);
  return data;
}

