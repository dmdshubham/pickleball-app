import { Dimensions, PixelRatio } from 'react-native';
import type { FontAttributes, UIKitTypography } from './types';
import { Fonts, FontSizes, FontWeight, Opacity, Spacing, windowHeight, windowWidth } from '@constants/common';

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
      fontSize: scaleFactor(FontSizes.fontMedium3),
      lineHeight: scaleFactor(FontSizes.fontMedium5),
      ...overrides.h1,
      ...overrides.shared,
    },
    h2: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(FontSizes.fontMedium1),
      lineHeight: scaleFactor(FontSizes.fontMedium5),
      letterSpacing: scaleFactor(-Spacing.spacingPoint2),
      ...overrides.h2,
      ...overrides.shared,
    },
    subtitle1: {
      fontWeight: FontWeight.medium,
      fontSize: scaleFactor(FontSizes.fontMedium1),
      lineHeight: scaleFactor(FontSizes.fontLarge1),
      letterSpacing: scaleFactor(-Spacing.spacingPoint2),
      ...overrides.subtitle1,
      ...overrides.shared,
    },
    subtitle2: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(FontSizes.fontMedium1),
      lineHeight: scaleFactor(FontSizes.fontLarge1),
      ...overrides.subtitle2,
      ...overrides.shared,
    },
    body1: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(FontSizes.fontMedium1),
      lineHeight: scaleFactor(FontSizes.fontMedium5),
      ...overrides.body1,
      ...overrides.shared,
    },
    body2: {
      fontWeight: FontWeight.medium,
      fontSize: scaleFactor(FontSizes.fontSmall4),
      lineHeight: scaleFactor(FontSizes.fontMedium1),
      ...overrides.body2,
      ...overrides.shared,
    },
    body3: {
      fontFamily:Fonts.sfProRegular,
      fontSize: scaleFactor(FontSizes.fontSmall4),
      ...overrides.body3,
      ...overrides.shared,
    },
    button: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(FontSizes.fontSmall4),
      lineHeight: scaleFactor(FontSizes.fontMedium1),
      letterSpacing: scaleFactor(Spacing.spacingPoint4),
      ...overrides.button,
      ...overrides.shared,
    },
    caption1: {
      fontFamily:Fonts.workSansMedium,
      fontSize: scaleFactor(FontSizes.fontSmall2),
      lineHeight: scaleFactor(FontSizes.fontSmall2),
      ...overrides.caption1,
      ...overrides.shared,
    },
    caption2: {
      fontWeight: FontWeight.normal,
      fontSize: scaleFactor(FontSizes.fontSmall2),
      lineHeight: scaleFactor(FontSizes.fontSmall2),
      ...overrides.caption2,
      ...overrides.shared,
    },
    caption3: {
      fontWeight: FontWeight.bold,
      fontSize: scaleFactor(FontSizes.fontSmall1),
      lineHeight: scaleFactor(FontSizes.fontSmall2),
      ...overrides.caption3,
      ...overrides.shared,
    },
    caption4: {
      fontFamily:Fonts.sfProRegular,
      fontSize: scaleFactor(FontSizes.fontSize10),
      lineHeight: scaleFactor(FontSizes.fontMedium1),
      ...overrides.caption4,
      ...overrides.shared,
    },
  };
};

export default createTypography;
