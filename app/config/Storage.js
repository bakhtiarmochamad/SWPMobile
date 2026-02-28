import { MMKV } from "react-native-mmkv";

const storage = new MMKV();

export const getToken = () => storage.getString("token");

export const setToken = (token) => storage.set("token", token);

export const removeToken = () => storage.delete("token");

// tambahan
export const setProfile = (profile) =>
  storage.set("profile", JSON.stringify(profile));

export const getProfile = () => {
  const data = storage.getString("profile");
  return data ? JSON.parse(data) : null;
};

export const removeProfile = () => storage.delete("profile");