import type { UIKitPalette } from './types';

// TODO: yet to explore some screns and UI elements of sendbird 
// so accordingly will replace colors with it's const vals

const Palette: UIKitPalette = {
  primary100: '#D9F518',
  primary200: '#C5DF16', //primary color getting used for icons, buttons, in dark theme
  primary300: '#9AAE11', //primary color getting used for icons, buttons, in light theme, button pressed
  primary400: '#77870D',
  primary500: '#5B670A',

  primaryL100: '#572BD6',
  primaryL200: '#4F27C3',
  primaryL300: '#3E1F98',
  primaryL400: '#301876',
  primaryL500: '#25125A',

  secondary100: '#A8E2AB',
  secondary200: '#69C085', //sec color in dark theme
  secondary300: '#259C72', //sec color in light theme
  secondary400: '#027D69',
  secondary500: '#066858',

  error100: '#FDAAAA',
  error200: '#F66161', // error color in dark theme
  error300: '#DE360B', // error color in light theme
  error400: '#BF0711',
  error500: '#9D091E',

  background50: '#FFFFFF',
  background100: '#EEEEEE',
  background200: '#E0E0E0',
  background300: '#BDBDBD',
  background400: '#393741',
  background500: '#2C2C2C', //header bg color, button disabled, 
  background600: '#15121E', //dark theme screen bg color
  background700: '#000000',
  background800: '#2C2934',

  overlay01: 'rgba(0,0,0,0.55)',
  overlay02: 'rgba(0,0,0,0.32)',

  information: '#ADC9FF',
  highlight: '#FFF2B6',
  transparent: 'transparent',

  onBackgroundLight01: 'rgba(0,0,0,0.88)', //channel default icons color, button content
  onBackgroundLight02: 'rgba(0,0,0,0.50)',
  onBackgroundLight03: 'rgba(0,0,0,0.38)',
  onBackgroundLight04: 'rgba(0,0,0,0.12)',

  onBackgroundDark01: 'rgba(255,255,255,0.88)', //color for heading, list item title, topbar title, gorup names, etc
  onBackgroundDark02: 'rgba(255,255,255,0.50)', //counts, dates, on/off etc
  onBackgroundDark03: '#ADACB0', //placeholders, times, subtitle in listitem, right side text in channels
  onBackgroundDark04: 'rgba(255,255,255,0.12)', //list item seperator, horizontal rules etc, disabled button content
};

export default Palette;
