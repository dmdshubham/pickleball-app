import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar, Platform } from 'react-native';

export const useSafePadding = () => {
  const insets = useSafeAreaInsets();

  const paddingTop = insets.top > 0 
    ? insets.top 
    : Platform.OS === 'android' 
      ? 16
      : 0;

  const paddingBottom = insets.bottom;

  return { paddingTop, paddingBottom, insets };
};
