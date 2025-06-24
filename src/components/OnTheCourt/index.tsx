import UserXIcon from '@assets/images/userX';
import { View } from 'react-native';
import { createStyles, styles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const OnTheCourt = ({ extraStyle }: { extraStyle?: object }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={[styles.leftIconImg, extraStyle]}>
      <UserXIcon color={theme.colors.background} />
    </View>
  );
};

export default OnTheCourt;
