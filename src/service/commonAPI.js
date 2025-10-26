import axios from "axios";

export const commonAPI = async (method, url, data) => {
  const reqConfig = {
    method,
    url,
    data,

  };

  return await axios(reqConfig);
};
