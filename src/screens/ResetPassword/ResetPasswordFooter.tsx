import Text from '@components/Text';
import { Buttons } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { goBack } from '@utils/navUtils';

const ResetPasswordFooter = () => {
  return (
    <Text
      onPress={goBack}
      content={'Buttons.CANCEL'}
      style={[globalStyles.secondaryText, styles.footer]}
    />
  );
};

export default ResetPasswordFooter;
