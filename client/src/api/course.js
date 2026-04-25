import api from './axios';

export const getAllCourses = async () => {
  const response = await api.get('/course');
  return response.data;
};

export const getCourseById = async (id) => {
  const response = await api.get(`/course/${id}`);
  return response.data;
};

export const createCourse = async (courseData) => {
  const response = await api.post('/course', courseData);
  return response.data;
};

export const updateCourse = async (id, courseData) => {
  const response = await api.patch(`/course/${id}`, courseData);
  return response.data;
};

export const deleteCourse = async (id) => {
  const response = await api.delete(`/course/${id}`);
  return response.data;
};
