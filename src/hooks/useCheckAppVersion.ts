import { useEffect, useState } from 'react';
import { Platform, Linking } from 'react-native';
import DeviceInfo from 'react-native-device-info';

export const useCheckAppVersion = () => {
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [latestVersion, setLatestVersion] = useState(null);

  useEffect(() => {
    checkVersion();
  }, []);

  const checkVersion = async () => {
    try {
      const currentVersion = DeviceInfo.getVersion();
      const appId = '6749895657';
      let storeVersion = null;
      if (Platform.OS === 'ios') {
        const response = await fetch(
          `https://itunes.apple.com/lookup?id=${appId}`,
        );
        const json = await response.json();
        storeVersion = json?.results?.[0]?.version;
        console.log('storeVersion', storeVersion, currentVersion);
        console.log('json', json);
      } else {
        const response = await fetch(
          'https://play.google.com/store/apps/details?id=com.pickleballgamemaker&hl=en&gl=US',
        );

        const html = await response.text();
        const versionMatch = html.match(/\[\[\["([0-9]+\.[0-9]+\.[0-9]+)"/);
        storeVersion = versionMatch ? versionMatch[1] : null;
      }

      if (storeVersion && compareVersions(storeVersion, currentVersion) > 0) {
        console.log('herererere ');

        setLatestVersion(storeVersion);
        setIsUpdateAvailable(true);
      }
    } catch (error) {
      console.log('Version check error:', error);
    }
  };

  const openStore = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('itms-apps://itunes.apple.com/app/idYOUR_IOS_APP_ID');
    } else {
      Linking.openURL(
        'https://play.google.com/store/apps/details?id=com.pickleballgamemaker',
      );
    }
  };

  return { isUpdateAvailable, latestVersion, openStore };
};

const compareVersions = (v1, v2) => {
  const v1Parts = v1.split('.').map(Number);
  const v2Parts = v2.split('.').map(Number);
  for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
    const a = v1Parts[i] || 0;
    const b = v2Parts[i] || 0;
    if (a > b) {
      return 1;
    }
    if (a < b) {
      return -1;
    }
  }
  return 0;
};
