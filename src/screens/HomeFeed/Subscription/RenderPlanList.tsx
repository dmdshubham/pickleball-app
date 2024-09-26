import CheckYello from '@assets/images/checkYellow';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { styles } from './styles';
import { RenderPlanListProps } from './types';

const RenderPlanList = ({ item }: RenderPlanListProps) => {
  return (
    <View style={styles.planList}>
      <CheckYello />
      <Text
        content={item}
        style={[globalStyles.normalText, styles.marginLeft8]}
      />
    </View>
  );
};
export default RenderPlanList;
