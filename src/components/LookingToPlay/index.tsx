import BlackBatIcon from '@assets/images/blackBatIcon';
import { Color } from '@constants/common';
import { TouchableOpacity } from 'react-native';
import { styles } from './styles';

const LookingToPlay = ({
  onPress,
  extraStyle,
}: {
  onPress?: () => void;
  extraStyle?: object;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.leftIconImg,
        { backgroundColor: Color.americanOrange },
        extraStyle,
      ]}>
      <BlackBatIcon />
    </TouchableOpacity>
  );
};

export default LookingToPlay;
