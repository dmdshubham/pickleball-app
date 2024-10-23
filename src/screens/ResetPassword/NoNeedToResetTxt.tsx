import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';

const NoNeedToResetTxt = () => {
  return (
    <Text
      content={'Labels.resetPassword.No_Need_To_Reset'}
      style={[
        globalStyles.secondaryText,
        globalStyles.marginBottom24,
        styles.noNeedToResetTxt,
      ]}
    />
  );
};

export default NoNeedToResetTxt;
