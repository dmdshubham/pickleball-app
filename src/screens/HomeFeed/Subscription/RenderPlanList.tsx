import CheckYello from '@assets/images/checkYellow';
import Text from '@components/Text';
import { View } from 'react-native';
import { styles } from './styles';
import { RenderPlanListProps } from './types';

const RenderPlanList = ({ item }: RenderPlanListProps) => {
  return (
    <View style={styles.planList}>
      <CheckYello />
      <Text
        content={item}
        style={[styles.secondaryText, styles.marginLeft8, styles.flexContainer]}
      />
    </View>
  );
};
export default RenderPlanList;
