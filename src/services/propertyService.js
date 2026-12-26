import axios from 'axios';

const API_URL = 'http://localhost:8080/api/properties';

export function getProperties() {
  return axios.get(API_URL);
}

export function addProperty(property) {
  return axios.post(API_URL, property);
}