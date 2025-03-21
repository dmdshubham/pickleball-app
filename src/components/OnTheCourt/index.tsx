import UserXIcon from '@assets/images/userX';
import { TouchableOpacity } from 'react-native';
import { styles } from './styles';

const OnTheCourt = ({
  onPress,
  extraStyle,
}: {
  onPress?: () => void;
  extraStyle?: object;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.leftIconImg, extraStyle]}>
      <UserXIcon />
    </TouchableOpacity>
  );
};

export default OnTheCourt;
