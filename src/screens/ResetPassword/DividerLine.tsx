import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { createStyles } from './styles';
import { View } from 'react-native';
import HorizontalRule from '@components/HorizontalRule';
import { useTheme } from '@styles/theme/ThemeProvider';

const DividerLine = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.dividerView}>
      <HorizontalRule style={styles.divider} />
      <Text content={'Labels.resetPassword.OR'} style={styles.or} />
      <HorizontalRule style={styles.divider} />
    </View>
  );
};

export default DividerLine;
