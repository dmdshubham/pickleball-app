import BlackBatIcon from '@assets/images/blackBatIcon';
import { Color } from '@constants/common';
import { View } from 'react-native';
import { styles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const LookingToPlay = ({ extraStyle }: { extraStyle?: object }) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.leftIconImg,
        { backgroundColor: Color.americanOrange },
        extraStyle,
      ]}>
      <BlackBatIcon color={theme.colors.background} />
    </View>
  );
};

export default LookingToPlay;
