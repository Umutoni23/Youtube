import axios from "axios";

const BASE_URL = "https://youtube-v311.p.rapidapi.com";
const API_KEY = import.meta.env.VITE_RAPID_API_KEY;

const options = {
  headers: {
    "x-rapidapi-key": API_KEY,
    "x-rapidapi-host": "youtube-v311.p.rapidapi.com",
  },
};

export const fetchFromAPI = async (url) => {
  if (!API_KEY) {
    const error = new Error("Missing RapidAPI key");
    error.code = "MISSING_API_KEY";
    throw error;
  }

  try {
    const { data } = await axios.get(`${BASE_URL}/${url}`, options);
    return data;
  } catch (error) {
    const status = error.response?.status;
    console.error("API Error:", status, error.response?.data || error.message);

    if (status === 429) {
      const rateLimitError = new Error("Rate limit reached");
      rateLimitError.code = "RATE_LIMITED";
      throw rateLimitError;
    }

    if (status === 401 || status === 403) {
      const authError = new Error("Invalid RapidAPI key");
      authError.code = "INVALID_API_KEY";
      throw authError;
    }

    const requestError = new Error("API request failed");
    requestError.code = "REQUEST_FAILED";
    throw requestError;
  }
};
