import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const api = {
  // GET /urls
  getAllUrls: async () => {
    const response = await apiClient.get('/urls');
    return response.data?.data ?? response.data ?? [];
  },
  
  // POST /shorten
  createShortUrl: async (originalUrl, customAlias) => {
    try {
      const payload = {
        originalUrl,
        customAlias: customAlias ? customAlias.trim() : undefined
      };
      console.log('Shorten payload:', payload);
      const response = await apiClient.post('/shorten', payload);
      return response.data?.data ?? response.data;
    } catch (err) {
      if (err?.response) {
        console.error('Shorten API error response:', err.response.status, err.response.data);
        const message = err.response.data?.message || err.response.data?.error || err.message;
        const e = new Error(message);
        e.cause = err;
        throw e;
      }
      throw err;
    }
  },

  // PUT /urls/:id
  updateUrl: async (id, originalUrl, alias) => {
    try {
      const response = await apiClient.put(`/urls/${id}`, {
        originalUrl,
        customAlias: alias
      });
      return response.data;
    } catch (err) {
      if (err?.response) {
        console.error('Update API error response:', err.response.status, err.response.data);
        const message = err.response.data?.message || err.response.data?.error || err.message;
        const e = new Error(message);
        e.cause = err;
        throw e;
      }
      throw err;
    }
  },

  // DELETE /urls/:id
  deleteUrl: async (id) => {
    await apiClient.delete(`/urls/${id}`);
    return true;
  },

  // GET /analytics/:shortCode
  getAnalytics: async (shortCode) => {
    const response = await apiClient.get(`/analytics/${shortCode}`);
    return response.data;
  }
};