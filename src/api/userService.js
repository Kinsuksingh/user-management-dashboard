import axios from 'axios';
import { API_URL } from '../utils/constants';

export const getUsers = () => axios.get(API_URL);

export const createUser = (user) => {
  // We need to map our frontend user structure back to the API structure if it were real,
  // but since it's a mock, we just post the data as is.
  return axios.post(API_URL, user);
};

export const updateUser = (id, user) => {
  return axios.put(`${API_URL}/${id}`, user);
};

export const deleteUser = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
