import CheckYello from '@assets/images/checkYellow';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Color, Spacing } from '@constants/common';

const ToggleButton = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <View>
        <Text content="7-Day" style={styles.weeklyText} />
        <Text content="Free Trial" style={globalStyles.topTabText} />
        <Text content="then $9.99/month" style={globalStyles.secondaryText} />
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
