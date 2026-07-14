import API from "../api/axiosConfig";

export const uploadPaper = async (formData) => {

  const response = await API.post(
    "/papers/upload",
    formData
  );

  return response.data;
};

export const getAllPapers = async () => {

  const response = await API.get("/papers");

  return response.data;
};