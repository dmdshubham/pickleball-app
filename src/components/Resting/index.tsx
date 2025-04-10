import { View } from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import Text from '@components/Text';
import RestingIcon from '@assets/images/resting';

const Resting = ({ extraStyle }: { extraStyle?: object }) => {
  return (
    <View
      style={[
        styles.leftIconImg,

        {
          backgroundColor: ColorPalette.error400,
        },
        extraStyle,
      ]}>
      <RestingIcon />
    </View>
  );
};

export default Resting;
