import Text from '@components/Text';
import { Buttons, Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { goBack } from '@utils/navUtils';

const ResetPasswordFooter = () => {
  return (
    <Text
      onPress={goBack}
      content={Buttons.CANCEL}
      style={[
        globalStyles.secondaryText,
        globalStyles.marginBottom24,
        styles.footer,
      ]}
    />
  );
};

export default ResetPasswordFooter;
