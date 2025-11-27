import { configureStore } from "@reduxjs/toolkit";
import PlayListSlice from './PlayListSlice.js';
import LikedSlice from './LikedSlice.js';

export const store = configureStore({
   reducer: {
    playlist: PlayListSlice,
    liked: LikedSlice
  }
})