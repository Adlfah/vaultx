import CryptoJS from "crypto-js";

/**
 * Derive a key from master password
 */
const getKey = (masterPassword) => {
  return CryptoJS.SHA256(masterPassword).toString();
};

export const encrypt = (text, masterPassword) => {
  const key = getKey(masterPassword);
  return CryptoJS.AES.encrypt(text, key).toString();
};

export const decrypt = (cipher, masterPassword) => {
  try {
    const key = getKey(masterPassword);
    const bytes = CryptoJS.AES.decrypt(cipher, key);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return "";
  }
};