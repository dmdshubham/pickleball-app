import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { createStyles } from './styles';
import { goBack } from '@utils/navUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

const ResetPasswordFooter = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  return (
    <Text
      onPress={goBack}
      content={'Buttons.CANCEL'}
      style={[globalStyles.secondaryText, styles.footer]}
    />
  );
};

export default ResetPasswordFooter;
