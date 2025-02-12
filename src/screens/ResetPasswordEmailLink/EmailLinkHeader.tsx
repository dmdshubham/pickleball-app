import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const ResetPasswordEmailLinkHeader = () => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);

  return (
    <Text
      style={globalStyles.primaryText}
      content={'Labels.resetPassword.Check_Your_Email'}
    />
  );
};
export default ResetPasswordEmailLinkHeader;
