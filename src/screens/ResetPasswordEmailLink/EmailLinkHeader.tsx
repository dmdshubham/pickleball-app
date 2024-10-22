import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';

const ResetPasswordEmailLinkHeader = () => {
  return (
    <Text
      style={globalStyles.primaryText}
      content={'Labels.resetPassword.Check_Your_Email'}
    />
  );
};
export default ResetPasswordEmailLinkHeader;
