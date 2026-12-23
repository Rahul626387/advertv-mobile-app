// import axios from 'axios';
// import {API_BASE_URL} from '../config';

// const api = axios.create({
//   baseURL: `${API_BASE_URL}/api`,
//   timeout: 20000,
//   headers: {'Content-Type': 'application/json'},
// });

// export const absoluteMediaUrl = filePath => {
//   if (!filePath) return '';
//   if (filePath.startsWith('http://') || filePath.startsWith('https://')) return filePath;
//   return `${API_BASE_URL}${filePath.startsWith('/') ? '' : '/'}${filePath}`;
// };

// export default api;



import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.10.34.67:5000/api',
  timeout: 20000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export const absoluteMediaUrl = filePath => {
  if (!filePath) return '';

  if (/^https?:\/\//i.test(filePath)) {
    return filePath;
  }

  return `http://10.10.34.67:5000/${String(filePath)
    .replace(/^\/+/, '')
    .replace(/^api\//i, '')}`;
};

export default api;