import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 8000,
});

export function getDiseases(params) {
  return api.get('/diseases', { params });
}

export function getDiseaseById(id) {
  return api.get(`/diseases/${id}`);
}

export function getCategories() {
  return api.get('/diseases/categories');
}

export function getAllSymptoms() {
  return api.get('/diseases/symptoms');
}

export function searchBySymptoms(symptoms) {
  return api.get('/diseases/search/symptoms', {
    params: { symptoms: symptoms.join(',') },
  });
}
