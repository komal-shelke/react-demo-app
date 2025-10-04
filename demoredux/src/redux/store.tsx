import { configureStore } from "@reduxjs/toolkit";
import slice from './slice';

const store = configureStore({ reducer: { Data: slice } });

export type RootState = ReturnType<typeof store.getState>;

export default store;