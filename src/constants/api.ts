export const API_BASE_URL = 'https://api.thecatapi.com/v1';
export const API_KEY = process.env.NEXT_PUBLIC_CAT_API_KEY || ''; 

if (!API_KEY) {
  console.error('API_KEY is not set! Please add NEXT_PUBLIC_CAT_API_KEY to your .env.local');
}