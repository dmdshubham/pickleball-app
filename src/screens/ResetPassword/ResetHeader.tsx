import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';

const ResetPasswordHeader = () => {
  return (
    <Text
      content={'Labels.resetPassword.Reset_Password_Header'}
      style={[globalStyles.primaryText, globalStyles.marginBottom24]}
    />
  );
};

export default ResetPasswordHeader;
