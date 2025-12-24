// redux/slices/persistChapterTestSlice.js
import { createSlice } from "@reduxjs/toolkit";
import CryptoJS from "crypto-js";

const SECRET_KEY = "your-secret-key"; 

// Helper functions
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
  chapterId: null, // decrypted value in store
  testId: null,    // decrypted value in store
};

const persistChapterTestSlice = createSlice({
  name: "persistChapterTest",
  initialState,
  reducers: {
    setPersistChapterId: (state, action) => {
      // Encrypt before persisting, store only encrypted
      state.chapterId = encrypt(action.payload);
    },
    setPersistTestId: (state, action) => {
      state.testId = encrypt(action.payload);
    },
    resetPersistChapterTest: () => initialState,
  },
});

// ✅ Selectors that auto-decrypt values
export const selectChapterId = (state) =>
  state.persistChapterTest.chapterId ? decrypt(state.persistChapterTest.chapterId) : null;

export const selectTestId = (state) =>
  state.persistChapterTest.testId ? decrypt(state.persistChapterTest.testId) : null;

export const {
  setPersistChapterId,
  setPersistTestId,
  resetPersistChapterTest,
} = persistChapterTestSlice.actions;

export default persistChapterTestSlice.reducer;
