import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { View } from 'react-native';

const DividerLine = () => {
  return (
    <View style={styles.dividerView}>
      <View style={styles.divider} />
      <Text content={Labels.resetPassword.OR} style={styles.or} />
      <View style={styles.divider} />
    </View>
  );
};

export default DividerLine;
