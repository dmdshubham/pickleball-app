import BlackBatIcon from '@assets/images/blackBatIcon';
import { Color } from '@constants/common';
import { View } from 'react-native';
import { styles } from './styles';

const LookingToPlay = ({ extraStyle }: { extraStyle?: object }) => {
  return (
    <View
      style={[
        styles.leftIconImg,
        { backgroundColor: Color.americanOrange },
        extraStyle,
      ]}>
      <BlackBatIcon />
    </View>
  );
};

export default LookingToPlay;
