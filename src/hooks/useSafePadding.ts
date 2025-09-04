import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import { useState, useEffect } from 'react';
import { isAndroid } from '@constants/platform';
import { Height, Length } from '@constants/common';

export const useSafePadding = () => {
  const insets = useSafeAreaInsets();
  const [hasButtonNavigation, setHasButtonNavigation] = useState(false);

  useEffect(() => {
    if (isAndroid) {
      // On Android, if bottom inset is 0 or very small, it likely means button navigation is being used
      // Button navigation typically doesn't provide proper safe area insets
      const screenHeight = Dimensions.get('screen').height;
      const windowHeight = Dimensions.get('window').height;
      
      // If the difference between screen and window height is significant (>30px) 
      // and bottom inset is small, we likely have button navigation
      const hasSystemUI = screenHeight - windowHeight > 30;
      const hasSmallBottomInset = insets.bottom < 20;
      
      setHasButtonNavigation(hasSystemUI && hasSmallBottomInset);
    }
  }, [insets.bottom]);

  const paddingTop = insets.top > Length.length0 
    ? insets.top 
    : isAndroid 
      ? Height.height16
      : Height.height0;

  // For Android button navigation, add extra padding to account for navigation bar
  const paddingBottom = isAndroid && hasButtonNavigation
    ? Math.max(insets.bottom, 48) // Ensure minimum 48px for button navigation
    : insets.bottom;

  return { paddingTop, paddingBottom, insets, hasButtonNavigation };
};
