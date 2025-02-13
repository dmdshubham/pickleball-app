import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const EmailExample = ({ email }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return <Text style={styles.emailExample} content={email} />;
};
export default EmailExample;
