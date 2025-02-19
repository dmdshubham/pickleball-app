import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const NoNeedToResetTxt = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);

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
