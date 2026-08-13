import { configureStore, createSlice } from "@reduxjs/toolkit";
export const authSlice = createSlice({
  name: "auth",
  initialState: { user_id: 1 },
  reducers: {
    setUserId: (s, a) => (s.user_id = a.payload),
  },
});
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
});
