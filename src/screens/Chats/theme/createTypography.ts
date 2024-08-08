import { Dimensions, PixelRatio } from 'react-native';
import type { FontAttributes, UIKitTypography } from './types';
import { FontWeight, windowHeight, windowWidth } from '@constants/common';

export type UIKitTypographyOverrides = Partial<UIKitTypography> & {
  shared?: Partial<FontAttributes>;
};

const DESIGNED_DEVICE_WIDTH = 360;

const createScaleFactor = (deviceWidth = DESIGNED_DEVICE_WIDTH) => {
    const ratio = Math.min(windowWidth, windowHeight) / deviceWidth;
    const rangedRatio = Math.min(Math.max(0.85, ratio), 1.25);
    return (dp: number) => PixelRatio.roundToNearestPixel(dp * rangedRatio);
  };

let DEFAULT_SCALE_FACTOR = createScaleFactor();

const createTypography = (
  overrides: UIKitTypographyOverrides = {},
  scaleFactor: (dp: number) => number = DEFAULT_SCALE_FACTOR,
): UIKitTypography => {
  return {
    h1: {
      fontWeight: FontWeight.medium,
      fontSize: scaleFactor(18),
      lineHeight: scaleFactor(20),
      ...overrides.h1,
      ...overrides.shared,
    },
    h2: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(16),
      lineHeight: scaleFactor(20),
      letterSpacing: scaleFactor(-0.2),
      ...overrides.h2,
      ...overrides.shared,
    },
    subtitle1: {
      fontWeight: FontWeight.medium,
      fontSize: scaleFactor(16),
      lineHeight: scaleFactor(22),
      letterSpacing: scaleFactor(-0.2),
      ...overrides.subtitle1,
      ...overrides.shared,
    },
    subtitle2: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(16),
      lineHeight: scaleFactor(22),
      ...overrides.subtitle2,
      ...overrides.shared,
    },
    body1: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(16),
      lineHeight: scaleFactor(20),
      ...overrides.body1,
      ...overrides.shared,
    },
    body2: {
      fontWeight: FontWeight.medium,
      fontSize: scaleFactor(14),
      lineHeight: scaleFactor(16),
      ...overrides.body2,
      ...overrides.shared,
    },
    body3: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(14),
      lineHeight: scaleFactor(20),
      ...overrides.body3,
      ...overrides.shared,
    },
    button: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(14),
      lineHeight: scaleFactor(16),
      letterSpacing: scaleFactor(0.4),
      ...overrides.button,
      ...overrides.shared,
    },
    caption1: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(12),
      lineHeight: scaleFactor(12),
      ...overrides.caption1,
      ...overrides.shared,
    },
    caption2: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(12),
      lineHeight: scaleFactor(12),
      ...overrides.caption2,
      ...overrides.shared,
    },
    caption3: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(11),
      lineHeight: scaleFactor(12),
      ...overrides.caption3,
      ...overrides.shared,
    },
    caption4: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(11),
      lineHeight: scaleFactor(12),
      ...overrides.caption4,
      ...overrides.shared,
    },
  };
};

export default createTypography;
