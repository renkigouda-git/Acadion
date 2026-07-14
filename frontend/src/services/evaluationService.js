import API from "../api/axiosConfig";

export const getAllResponses =
  async () => {

    const response =
      await API.get(
        "/responses"
      );

    return response.data;
};

export const evaluateResponse =
  async (data) => {

    const response =
      await API.put(
        "/responses/evaluate",
        data
      );

    return response.data;
};