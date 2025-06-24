import Text from '@components/Text';
import { Color, LoaderSize } from '@constants/common';
import { ActivityIndicator, View } from 'react-native';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import { useTheme } from '@styles/theme/ThemeProvider';

const PaginationFooter = () => {
  const { theme } = useTheme();
  return (
    <View style={styles.footerLoader}>
      <ActivityIndicator size={LoaderSize.Large} color={theme.dark ? Color.arcticLime: Color.iris} />
      <Text content={Labels.setStatus.Loading_More} style={styles.footerText} />
    </View>
  );
};

export default PaginationFooter;
