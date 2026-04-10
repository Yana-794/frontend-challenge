export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

export interface Favorite {
  id: number;
  image_id: string;
  user_id: string;
  sub_id?: string;
  image?: CatImage;
}

export interface AddFavoriteResponse {
  id: number;
  message: string;
}