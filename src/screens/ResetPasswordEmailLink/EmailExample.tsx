import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';

const EmailExample = () => {
  return (
    <Text
      style={styles.emailExample}
      content={'Labels.resetPassword.Email_Example'}
    />
  );
};
export default EmailExample;
