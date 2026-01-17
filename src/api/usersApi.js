import axios from "axios";

const USERS_URL = "https://696b9d65624d7ddccaa1a710.mockapi.io/users";

export const getUserByUid = async (uid) => {
  try {
    const response = await axios.get(USERS_URL);
    return response.data.find((user) => user.uid === uid) || null;
  } catch (error) {
    console.error("Ошибка получения пользователей:", error);
    return null;
  }
};

export const createUser = async (user) => {
  return await axios.post(USERS_URL, user);
};
