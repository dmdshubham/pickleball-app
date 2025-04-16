import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { styles } from './styles';
import { ButtonRole } from '@constants/common';
import Button from '@components/Button';
import { RenderSubscriptionListProps } from './types';

const RenderSubscriptionList = ({
  label,
  monthly,
  totalAmt,
  isSubscribed = false,
}: RenderSubscriptionListProps) => {
  return (
    <View style={[styles.container, globalStyles.marginBottom24]}>
      <View>
        <Text content={label} style={styles.weeklyText} />
        <Text content={monthly} style={globalStyles.topTabText} />
        <Text content={totalAmt} style={styles.secondaryText} />
      </View>

      <Button
        title={
          isSubscribed
            ? 'Buttons.CANCEL'
            : 'Labels.myAccount.subscriptionScreen.subscribe'
        }
        width={120}
        role={ButtonRole.primarySmallHeight}
      />
      {isSubscribed ? (
        <View style={styles.labelContainer}>
          <Text content={'Buttons.ACTIVE'} style={styles.activeText} />
        </View>
      ) : null}
    </View>
  );
};
export default RenderSubscriptionList;
