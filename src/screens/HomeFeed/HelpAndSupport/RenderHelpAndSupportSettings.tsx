import { RightArrow } from '@assets/images';
import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { Color, Spacing } from '@constants/common';
import { styles } from './styles';

interface RenderHelpSupportSettingsProps {
  item: itemProps;
}
interface itemProps {
  icon: any;
  itemName: string;
}

const RenderHelpAndSupportSettings = ({
  item,
}: RenderHelpSupportSettingsProps) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.subContainer}>
        {item.icon}
        <Text
          content={item.itemName}
          style={[globalStyles.header2, styles.marginLeft16]}
        />
      </View>
    </TouchableOpacity>
  );
};

export default RenderHelpAndSupportSettings;
