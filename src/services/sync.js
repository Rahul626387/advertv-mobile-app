import api from './api';
import {getDeviceUuid} from './device';

export async function syncDeviceMedia() {
  const deviceUuid = await getDeviceUuid();
  const response = await api.get(`/tv/${encodeURIComponent(deviceUuid)}/sync`);
  return response.data;
}

export async function reportPlayback(payload) {
  const deviceUuid = await getDeviceUuid();
  return api.post(`/tv/${encodeURIComponent(deviceUuid)}/playback`, payload);
}

export async function reportDownloadStatus(payload) {
  const deviceUuid = await getDeviceUuid();
  return api.post(`/tv/${encodeURIComponent(deviceUuid)}/download-status`, payload);
}
