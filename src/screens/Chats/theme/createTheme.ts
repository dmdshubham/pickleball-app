import type { UIKitColors, UIKitColorScheme, UIKitTheme } from './types';
import Palette from './Palette';
import createTypography, { UIKitTypographyOverrides } from './createTypography';
import { Fonts } from '@constants/common';

type Options = {
  colorScheme: UIKitTheme['colorScheme'];
  colors: (palette: UIKitTheme['palette']) => UIKitColors;
  palette?: UIKitTheme['palette'];
  typography?: UIKitTypographyOverrides;
};

const createSelectByColorScheme = (colorScheme: UIKitColorScheme): UIKitTheme['select'] => {
  return (options) => {
    const value = options[colorScheme ?? 'default'] ?? options['light'] ?? options['dark'] ?? options['default'];
    if (!value) throw Error('Not provided any selectable color scheme values');
    return value;
  };
};


const createTheme = ({
  colorScheme,
  palette = Palette,
  colors: createColors,
  typography = { shared: { fontFamily: Fonts.workSansRegular } },
}: Options): UIKitTheme => {
  let _palette = palette;
  let _colors = createColors(_palette);

  return {
    colorScheme,
    select: createSelectByColorScheme(colorScheme),
    get palette() {
      return _palette;
    },
    set palette(value) {
      _palette = value;
      _colors = createColors(_palette);
    },
    get colors() {
      return _colors;
    },
    set colors(value) {
      _colors = value;
    },
    typography: createTypography(typography),
  };
};

export default createTheme;
