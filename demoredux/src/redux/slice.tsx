import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Each entry will store a name and an address
export interface IUserEntry {
  name: string;
  address?: string;
}

export interface IUserState {
  entries: IUserEntry[];
}

const initialStateValue: IUserState = { entries: [] };

const slice = createSlice({
  name: "user",
  initialState: initialStateValue,
  reducers: {
    // Accept an object { name, address } and push to entries
    addName: (state, action: PayloadAction<IUserEntry>) => {
      state.entries.push(action.payload);
    },
    // Remove an entry by its index in the entries array
    removeEntry: (state, action: PayloadAction<number>) => {
      const idx = action.payload;
      if (idx >= 0 && idx < state.entries.length) {
        state.entries.splice(idx, 1);
      }
    },
    // Update an existing entry by index
    updateEntry: (
      state,
      action: PayloadAction<{ index: number; name: string; address?: string }>
    ) => {
      const { index, name, address } = action.payload;
      const entry = state.entries[index];
      if (entry) {
        entry.name = name;
        entry.address = address;
      }
    },
  },
});

export const { addName, removeEntry, updateEntry } = slice.actions;
export default slice.reducer;
