import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { styles } from './styles';
import { ButtonRole } from '@constants/common';
import { Labels } from '@constants/labels';
import Button from '@components/Button';
import { RenderSubscriptionListProps } from './types';

const RenderSubscriptionList = ({ item }: RenderSubscriptionListProps) => {
  return (
    <View style={[styles.container, globalStyles.marginBottom24]}>
      <View>
        <Text content={item?.label} style={styles.weeklyText} />
        <Text content={item?.monthly} style={globalStyles.topTabText} />
        <Text content={item?.totalAmt} style={globalStyles.secondaryText} />
      </View>

      <Button
        title={'Labels.myAccount.subscriptionScreen.subscribe'}
        width={120}
        role={ButtonRole.primarySmallHeight}
      />
    </View>
  );
};
export default RenderSubscriptionList;
