import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CatImage } from "@/types/cat.types";

interface CatsState {
  items: CatImage[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

const initialState: CatsState = {
  items: [],
  loading: false,
  error: null,
  page: 0,
  hasMore: true,
};

const catsSlice = createSlice({
  name: "cats",
  initialState,
  reducers: {
    setCats: (
      state,
      action: PayloadAction<{
        cats: CatImage[];
        page: number;
        hasMore: boolean;
        append: boolean;
      }>,
    ) => {
      if (action.payload.page === 0) {
        state.items = action.payload.cats;
      } else {
        state.items = [...state.items, ...action.payload.cats];
      }
      state.page = action.payload.page;
      state.hasMore = action.payload.hasMore;
    },
    setCatsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setCatsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearCats: (state) => {
      state.items = [];
      state.page = 0;
      state.hasMore = true;
      state.error = null;
    },
  },
});

export const { setCats, setCatsLoading, setCatsError, clearCats } =
  catsSlice.actions;
export default catsSlice.reducer;
