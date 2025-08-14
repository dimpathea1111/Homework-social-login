

import { AES, enc } from "crypto-js";
import secureLocalStorage from "react-secure-storage";

// Environment key for encryption
const ENCRYPT_KEY = import.meta.env.VITE_ENCRYPTED_KEY;

// Encrypt token
export const encryptedToken = (plainToken) => {
  if (!plainToken) return null;
  const dataEncrypted = AES.encrypt(plainToken, ENCRYPT_KEY).toString();
  console.log("Encrypted Token: ", dataEncrypted);
  return dataEncrypted;
};

// Store encrypted token in secure local storage
export const storeAccessToken = (accessToken) => {
  if (!accessToken) return;
  console.log("Storing Access Token: ", accessToken);
  const dataEncrypted = encryptedToken(accessToken);
  secureLocalStorage.setItem(ENCRYPT_KEY, dataEncrypted);
};

// Decrypt token
export const decryptedAccessToken = (encryptedToken) => {
  if (!encryptedToken) return null;
  const decryptedBytes = AES.decrypt(encryptedToken, ENCRYPT_KEY);
  return decryptedBytes.toString(enc.Utf8);
};

// Get decrypted token from secure local storage
export const getDecryptedAccessToken = () => {
  const encryptedToken = secureLocalStorage.getItem(ENCRYPT_KEY);
  console.log("Stored Encrypted Token: ", encryptedToken);
  if (!encryptedToken) return null;
  return decryptedAccessToken(encryptedToken);
};
