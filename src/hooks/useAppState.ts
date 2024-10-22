import { AppStateEnum } from '@enums/ENUM';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

const useAppState = () => {
  const [appState, setAppState] = useState(AppStateEnum.ACTIVE);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === AppStateEnum.ACTIVE) {
        setAppState(AppStateEnum.ACTIVE);
      } else if (nextAppState === AppStateEnum.BACKGROUND) {
        setAppState(AppStateEnum.BACKGROUND);
      } else {
        setAppState(AppStateEnum.INACTIVE);
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, []);

  return appState;
};

export default useAppState;
