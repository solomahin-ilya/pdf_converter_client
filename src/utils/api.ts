import ky from 'ky';

const BASE_URL = 'http://localhost:8000';

export const get = async (path: string) => await ky.get(`${BASE_URL}${path}`);
export const post = async <T>(path: string, body: T) =>
  await ky.post(`${BASE_URL}${path}`, { body });
