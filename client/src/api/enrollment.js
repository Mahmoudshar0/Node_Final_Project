import api from './axios';

export const enrollInCourse = async (courseId) => {
  const response = await api.post('/enrollment', { courseId });
  return response.data;
};

export const getMyEnrolledCourses = async () => {
  const response = await api.get('/enrollment/my');
  return response.data;
};

export const getCourseEnrollments = async (courseId) => {
  const response = await api.get(`/enrollment/course/${courseId}`);
  return response.data;
};

export const getTeacherStats = async () => {
  const response = await api.get('/enrollment/teacher-stats');
  return response.data;
};

export const getAdminStats = async () => {
  const response = await api.get('/enrollment/admin-stats');
  return response.data;
};

export const unenrollFromCourse = async (courseId) => {
  const response = await api.delete(`/enrollment/${courseId}`);
  return response.data;
};
