import { useTheme } from '../styles/theme/ThemeProvider';
import { StyleSheet } from 'react-native';

export const useStyles = (styles: (theme: any) => any) => {
  const { theme } = useTheme();
  return StyleSheet.create(styles(theme));
};
