import API from "../api/axiosConfig";

export const submitResponses =
  async (data) => {

    const response =
      await API.post(
        "/responses",
        data
      );

    return response.data;
};
export const getStudentResults =
  async (usn) => {

    const response =
      await API.get(
        `/responses/student/${usn}`
      );

    return response.data;
};