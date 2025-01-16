import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';

const EmailExample = ({ email }) => {
  return <Text style={styles.emailExample} content={email} />;
};
export default EmailExample;
