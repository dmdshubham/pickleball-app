import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const ResetPasswordHeader = () => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  return (
    <Text
      content={'Labels.resetPassword.Reset_Password_Header'}
      style={[globalStyles.primaryText, globalStyles.marginBottom24]}
    />
  );
};

export default ResetPasswordHeader;
