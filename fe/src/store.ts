import { configureStore, createSlice } from "@reduxjs/toolkit";
export const authSlice = createSlice({
  name: "auth",
  initialState: { user_id: 1 },
  reducers: {
    setUserId: (s, a) => (s.user_id = a.payload),
  },
});

type DarkModeState = { darkMode: string };
export const darkModeSlice = createSlice({
  name: "darkMode",
  initialState: {
    darkMode: "dark",
  },
  reducers: {
    setMode: (s: DarkModeState, a: { payload: string }) => {
      s.darkMode = a.payload;
      s.darkMode === "dark"
        ? document.body.classList.add("dark")
        : document.body.classList.remove("dark");
    },
  },
});

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    darkMode: darkModeSlice.reducer,
  },
});
