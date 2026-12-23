import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';
import api from './api';

const DEVICE_UUID_KEY = 'advertv_device_uuid';
const PAIR_CODE_KEY = 'advertv_pair_code';

export async function getOrCreateDeviceUuid() {
  let value = await AsyncStorage.getItem(DEVICE_UUID_KEY);
  if (!value) {
    value = String(uuid.v4());
    await AsyncStorage.setItem(DEVICE_UUID_KEY, value);
  }
  return value;
}

export async function registerDevice() {
  const device_uuid = await getOrCreateDeviceUuid();
  const response = await api.post('/devices/register', {
    device_uuid,
    brand: 'Android TV',
    model: 'Android TV Device',
    os: 'Android',
    os_version: '',
    app_version: '1.0.0',
  });
  if (response.data?.pair_code) {
    await AsyncStorage.setItem(PAIR_CODE_KEY, String(response.data.pair_code));
  }
  return response.data;
}

export async function getPairCode() {
  return AsyncStorage.getItem(PAIR_CODE_KEY);
}

export async function checkPairStatus(pairCode) {
  const response = await api.get(`/devices/pair-status/${encodeURIComponent(pairCode)}`);
  return response.data;
}

export async function sendHeartbeat() {
  const device_uuid = await getOrCreateDeviceUuid();
  return api.post('/devices/heartbeat', {device_uuid});
}

export async function getDeviceUuid() {
  return getOrCreateDeviceUuid();
}

export async function clearPairCodeForTesting() {
  await AsyncStorage.removeItem(PAIR_CODE_KEY);
}
