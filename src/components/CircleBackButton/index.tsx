import { useTheme } from '@styles/theme/ThemeProvider';
import { View } from 'react-native';
import { createStyles } from './styles';

const CircleBackButton = ({ icon }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return <View style={styles.container}>{icon}</View>;
};
export default CircleBackButton;
