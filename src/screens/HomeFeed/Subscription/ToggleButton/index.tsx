import CheckYello from '@assets/images/checkYellow';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { styles } from './styles';
import { Color, Spacing } from '@constants/common';
import TouchableOpacity from '@components/Touchable';

const ToggleButton = ({ subscriptionToggleBtnData }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View>
        <Text
          content={subscriptionToggleBtnData.day}
          style={styles.weeklyText}
        />
        <Text
          content={subscriptionToggleBtnData.trial}
          style={globalStyles.topTabText}
        />
        <Text
          content={subscriptionToggleBtnData.amount}
          style={globalStyles.secondaryText}
        />
      </View>
      <View style={styles.checkBoxStyle}>
        <CheckYello
          height={Spacing.medium2}
          width={Spacing.medium2}
          color={Color.white}
        />
      </View>
    </TouchableOpacity>
  );
};
export default ToggleButton;
