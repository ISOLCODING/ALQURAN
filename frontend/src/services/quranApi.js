import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api/quran';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const quranApi = {
  getAllSurat: async () => {
    try {
      const response = await apiClient.get('/surat');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching surat list:', error);
      throw error;
    }
  },

  getSuratDetail: async (nomorSurat) => {
    try {
      const response = await apiClient.get(`/surat/${nomorSurat}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching surat ${nomorSurat}:`, error);
      throw error;
    }
  },
  
  getTafsir: async (nomorSurat) => {
      try {
          const response = await apiClient.get(`/tafsir/${nomorSurat}`);
          return response.data.data;
      } catch (error) {
          console.error(`Error fetching tafsir ${nomorSurat}:`, error);
          throw error;
      }
  }
};

export default quranApi;
