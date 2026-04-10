import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL, API_KEY } from "@/constants/api";
import { CatImage } from "@/types/cat.types";
import { setCats, setCatsLoading, setCatsError } from "./catsSlice";

// получение котиков
export const fetchCats = createAsyncThunk(
  "cats/fetchCats",
  async (
    { page, limit = 12 }: { page: number; limit?: number },
    { dispatch, rejectWithValue },
  ) => {
    dispatch(setCatsLoading(true));

    try {
      const response = await fetch(
        `${API_BASE_URL}/images/search?limit=${limit}&page=${page}`,
        {
          headers: {
            "x-api-key": API_KEY || "",
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch cats");
      }

      const data: CatImage[] = await response.json();
      const hasMore = data.length === limit;

      dispatch(setCats({ cats: data, page, hasMore }));
      return { cats: data, page, hasMore };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      dispatch(setCatsError(errorMessage));
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setCatsLoading(false));
    }
  },
);
