import { createSlice } from "@reduxjs/toolkit";
import CryptoJS from "crypto-js";

const SECRET_KEY = "super-secret-key"; // ideally keep in .env

// Helpers
const encrypt = (data) => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
};

const decrypt = (cipherText) => {
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  } catch (err) {
    console.error("Decryption error:", err);
    return null;
  }
};

const initialState = {
  encryptedId: null, // stored as encrypted
};

const encryptedSubjectSlice = createSlice({
  name: "encryptedSubject",
  initialState,
  reducers: {
    setEncryptedSubjectId: (state, action) => {
      state.encryptedId = encrypt(action.payload);
    },
    clearEncryptedSubjectId: (state) => {
      state.encryptedId = null;
    },
  },
});

// ✅ Selector to get decrypted subjectId
export const selectSubjectId = (state) =>
  state.encryptedSubject.encryptedId
    ? decrypt(state.encryptedSubject.encryptedId)
    : null;

export const { setEncryptedSubjectId, clearEncryptedSubjectId } =
  encryptedSubjectSlice.actions;

export default encryptedSubjectSlice.reducer;
