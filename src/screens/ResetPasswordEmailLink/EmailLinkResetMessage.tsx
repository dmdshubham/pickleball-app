import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';

const EmailLinkResetMessage = () => {
  return (
    <Text
      style={globalStyles.subHeading}
      content={'Labels.resetPassword.Email_Link_Reset_Message'}
    />
  );
};
export default EmailLinkResetMessage;
