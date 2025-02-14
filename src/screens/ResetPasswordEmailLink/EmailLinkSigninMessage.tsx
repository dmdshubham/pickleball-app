import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const EmailLinkSigninMessage = () => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);

  return (
    <Text
      style={globalStyles.subHeading}
      content={'Labels.resetPassword.Email_Link_Signin_Message'}
    />
  );
};
export default EmailLinkSigninMessage;
