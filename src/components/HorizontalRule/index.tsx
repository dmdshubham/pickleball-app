import { View } from 'react-native';
import { styles } from './styles';

const HorizontalRule = ({ style }: { style?: any }) => {
  return <View style={[styles.horizontalRule, style]} />;
};

export default HorizontalRule;
