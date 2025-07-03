import CheckYello from '@assets/images/checkYellow';
import Text from '@components/Text';
import { View } from 'react-native';
import { createStyles } from './styles';
import { RenderPlanListProps } from './types';
import { useTheme } from '@styles/theme/ThemeProvider';

const RenderPlanList = ({ item }: RenderPlanListProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.planList}>
      <CheckYello color={theme.colors.textActive} />
      <Text
        content={item}
        style={[styles.secondaryText, styles.marginLeft8, styles.flexContainer]}
      />
    </View>
  );
};
export default RenderPlanList;
