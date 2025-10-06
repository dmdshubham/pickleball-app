import { Dimensions } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { sha256 } from 'js-sha256';

function getDevicePlatform(userAgent: string) {
  const osMatch = userAgent.match(/(iPhone|iPad|Android)/i);
  const osMatchObj = osMatch ? osMatch[1] : undefined;
  const os = osMatchObj ? osMatchObj.toLowerCase() : 'unknown';
  return os;
}

// Fetch IP from public API
async function fetchPublicIp(): Promise<string> {
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const data = await res.json();
    return data.ip || '0.0.0.0';
  } catch (error) {
    return '0.0.0.0';
  }
}

export async function getDeviceFingerprint(): Promise<string> {
  const { width, height } = Dimensions.get('window');
  const screenWidth = width.toString();
  const screenHeight = height.toString();
  const userAgent = await DeviceInfo.getUserAgent();
  const devicePlatform = getDevicePlatform(userAgent).toString();

  const ipAddress = await fetchPublicIp();

  const components = [ipAddress, devicePlatform, screenWidth, screenHeight];
  const fingerprintString = components.join('|');
  return sha256(fingerprintString);
}
