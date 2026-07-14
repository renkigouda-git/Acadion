import API from "../api/axiosConfig";

// PENDING USERS
export const getPendingUsers = async () => {
  const response = await API.get(
    "/admin/pending-users"
  );

  return response.data;
};

// APPROVE USER
export const approveUser = async (email) => {
  const response = await API.post(
    `/admin/approve?email=${email}`
  );

  return response.data;
};

// REJECT USER
export const rejectUser = async (email) => {
  const response = await API.delete(
    `/admin/reject?email=${email}`
  );

  return response.data;
};

// GET STUDENTS
export const getStudents = async () => {
  const response = await API.get(
    "/admin/students"
  );

  return response.data;
};

// GET TEACHERS
export const getTeachers = async () => {
  const response = await API.get(
    "/admin/teachers"
  );

  return response.data;
};