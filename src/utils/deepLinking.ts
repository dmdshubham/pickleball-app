import moment from 'moment';
import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { sha256 } from 'js-sha256';
import { windowHeight, windowWidth } from '@constants/common';

export async function getDeviceFingerprint(): Promise<string> {
  const userAgent = await DeviceInfo.getUserAgent();
  const platform = Platform.OS;
  const screenWidth = windowWidth;
  const screenHeight =windowHeight;
  const timeZone = moment.tz.guess();

  const components = [userAgent, platform, screenWidth, screenHeight, timeZone];
  const fingerprintString = components.join('|');

  // js-sha256 library is used to generate the hash
  return sha256(fingerprintString);

}