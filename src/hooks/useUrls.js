import { useEffect, useState } from "react";
import api from "../services/api";

const useUrls = () => {
  const [urls, setUrls] = useState([]);

  const fetchUrls = async () => {
    try {
      const response = await api.get(
        "/urls"
      );

      setUrls(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  return {
    urls,
    fetchUrls,
  };
};

export default useUrls;