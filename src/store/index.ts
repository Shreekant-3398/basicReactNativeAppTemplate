import { configureStore, combineReducers } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer, persistStore } from "redux-persist";

import themeReducer from "./slices/themeSlice";

const rootReducer = combineReducers({
  theme: themeReducer,
  // add more reducers here in the future
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: [
    "theme",
    // Add other Slices here
  ],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
