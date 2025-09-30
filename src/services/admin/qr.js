import client from '@/utils/axios';

export const generateQr = async (params = {}) => {
  const response = await client.get('/api/qr', { params });
  return response.data;
};