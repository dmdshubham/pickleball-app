import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { View } from 'react-native';
import HorizontalRule from '@components/HorizontalRule';

const DividerLine = () => {
  return (
    <View style={styles.dividerView}>
      <HorizontalRule style={styles.divider} />
      <Text content={'Labels.resetPassword.OR'} style={styles.or} />
      <HorizontalRule style={styles.divider} />
    </View>
  );
};

export default DividerLine;
