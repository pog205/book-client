import client from '@/utils/axios';

// Lấy tất cả tác giả
export const getAllAuthors = async (params = {}) => {
  try {
    const response = await client.get('/api/authors/page', { params });
    return response.data.data;
  } catch (error) {
    console.error("Error fetching authors:", error);
    throw error;
  }
};

export const addAuthor = async (author) => {
  try {
    const response = await client.post('/api/authors', author);
    return response.data.data;
  } catch (error) {
    console.error("Error adding author:", error);
    throw error;
  }
};

export const updateAuthor = async (id, author) => {
  try {
    const response = await client.put(`/api/authors/${id}`, author);
    return response.data.data;
  } catch (error) {
    console.error("Error updating author:", error);
    throw error;
  }
};

export const deleteAuthor = async (id) => {
  try {
    const response = await client.delete(`/api/authors/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error deleting author:", error);
    throw error;
  }
};

export const getAuthorById = async (id) => {
  try {
    const response = await client.get(`/api/authors/${id}`);
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// Đổi trạng thái tác giả
export const toggleStatus = async (id) => {
  try {
    const response = await client.patch(`/api/authors/${id}/toggle-status`);
    return response.data.data;
  } catch (error) {
    console.error("Error toggling author status:", error);
    throw error;
  }
};
