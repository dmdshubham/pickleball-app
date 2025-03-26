import UserXIcon from '@assets/images/userX';
import { View } from 'react-native';
import { styles } from './styles';

const OnTheCourt = ({ extraStyle }: { extraStyle?: object }) => {
  return (
    <View style={[styles.leftIconImg, extraStyle]}>
      <UserXIcon />
    </View>
  );
};

export default OnTheCourt;
