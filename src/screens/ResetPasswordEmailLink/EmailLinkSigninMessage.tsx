import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';

const EmailLinkSigninMessage = () => {
  return (
    <Text
      style={globalStyles.subHeading}
      content={'Labels.resetPassword.Email_Link_Signin_Message'}
    />
  );
};
export default EmailLinkSigninMessage;
