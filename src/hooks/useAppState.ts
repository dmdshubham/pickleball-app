import { useEffect, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { AppStateEnum } from '@enums/ENUM';

export type AppStateType = `${AppStateEnum}`;

const useAppState = (): AppStateType => {
  const [appState, setAppState] = useState<AppStateType>(AppState.currentState as AppStateType);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus | string) => {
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
