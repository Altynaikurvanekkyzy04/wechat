import axios from "axios";

const MESSAGES_URL = "https://696b9d65624d7ddccaa1a710.mockapi.io/messages";

/**
 * Получить все сообщения
 */
export const getMessages = async () => {
  const response = await axios.get(MESSAGES_URL);
  return response.data;
};

/**
 * Отправить сообщение
 */
export const createMessage = async (message) => {
  const response = await axios.post(MESSAGES_URL, message);
  return response.data;
};

/**
 * Удалить сообщение по id
 */
export const deleteMessage = async (id) => {
  await axios.delete(`${MESSAGES_URL}/${id}`);
};
