import { View } from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import Text from '@components/Text';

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
      <Text content="||" style={styles.restingTxt} />
    </View>
  );
};

export default Resting;
