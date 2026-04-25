import api from './axios';

export const getCourseRatings = async (courseId) => {
  const response = await api.get(`/rate/course/${courseId}`);
  return response.data;
};

export const rateCourse = async (rateData) => {
  const response = await api.post('/rate', rateData);
  return response.data;
};

export const updateRate = async (id, rateData) => {
  const response = await api.patch(`/rate/${id}`, rateData);
  return response.data;
};

export const deleteRate = async (id) => {
  const response = await api.delete(`/rate/${id}`);
  return response.data;
};

export const getAdminStats = async () => {
  const response = await api.get('/rate/admin-stats');
  return response.data;
};
