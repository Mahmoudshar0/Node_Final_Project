import api from './axios';

export const getLessonComments = async (lessonId) => {
  const response = await api.get(`/comment/lesson/${lessonId}`);
  return response.data;
};

export const createComment = async (commentData) => {
  const response = await api.post('/comment', commentData);
  return response.data;
};

export const updateComment = async (id, commentData) => {
  const response = await api.patch(`/comment/${id}`, commentData);
  return response.data;
};

export const deleteComment = async (id) => {
  const response = await api.delete(`/comment/${id}`);
  return response.data;
};
