import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

export const useApi = () => {
  const apiClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
  });

  const get = async (url: string, config?: AxiosRequestConfig): Promise<AxiosResponse> => {
    return await apiClient.get(url, config);
  };

  const post = async (url: string, data: any, config?: AxiosRequestConfig): Promise<AxiosResponse> => {
    return await apiClient.post(url, data, config);
  };

  // Add other HTTP methods as necessary.

  return { get, post };
};