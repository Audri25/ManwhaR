import axios from "axios";

const MAL_CLIENT_ID = "02bcdd14b680218189236985484819cd";

const api = axios.create({
  baseURL: "https://api.myanimelist.net/v2",
  timeout: 15000,
  headers: {
    "X-MAL-CLIENT-ID": MAL_CLIENT_ID,
  },
});

export default api;