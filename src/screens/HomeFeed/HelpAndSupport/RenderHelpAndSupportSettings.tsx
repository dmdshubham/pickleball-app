import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { RenderHelpSupportSettingsProps } from '@types/common';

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
