import api from './axios';

export const getCourseLessons = async (courseId) => {
  const response = await api.get(`/lesson/course/${courseId}`);
  return response.data;
};

export const getLessonById = async (id) => {
  const response = await api.get(`/lesson/${id}`);
  return response.data;
};

export const createLesson = async (lessonData) => {
  const response = await api.post('/lesson', lessonData);
  return response.data;
};

export const updateLesson = async (id, lessonData) => {
  const response = await api.patch(`/lesson/${id}`, lessonData);
  return response.data;
};

export const deleteLesson = async (id) => {
  const response = await api.delete(`/lesson/${id}`);
  return response.data;
};
