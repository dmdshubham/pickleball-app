import { TouchableOpacity } from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import Text from '@components/Text';

const Resting = ({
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

        {
          backgroundColor: ColorPalette.error400,
        },
        extraStyle,
      ]}>
      <Text content="||" style={styles.restingTxt} />
    </TouchableOpacity>
  );
};

export default Resting;
