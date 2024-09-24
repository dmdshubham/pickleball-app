import { RightArrow } from '@assets/images';
import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import { Color, Spacing } from '@constants/common';

interface RenderAccountSettingsProps {
  item: itemProps;
}
interface itemProps {
  icon: any;
  itemName: string;
}

const RenderAccountSettings = ({ item }: RenderAccountSettingsProps) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.subContainer}>
        {item.icon}
        <Text
          content={item.itemName}
          style={[globalStyles.header2, styles.marginLeft16]}
        />
      </View>
      <RightArrow size={Spacing.large3} color={Color.white} />
    </TouchableOpacity>
  );
};

export default RenderAccountSettings;
