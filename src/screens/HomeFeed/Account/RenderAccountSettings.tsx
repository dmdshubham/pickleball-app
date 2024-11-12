import { RightArrow } from '@assets/images';
import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import { Color, Spacing } from '@constants/common';

interface RenderAccountSettingsProps {
  item: itemProps;
  handleAccountSetting: (itemName: string) => void;
}
interface itemProps {
  icon: any;
  itemName: string;
}

const RenderAccountSettings = ({
  item,
  handleAccountSetting,
}: RenderAccountSettingsProps) => {
  return (
    <TouchableOpacity
      onPress={() => handleAccountSetting(item.itemName)}
      style={styles.container}>
      <View style={styles.subContainer}>
        {item.icon}
        <Text
          content={item.itemName}
          style={[globalStyles.header2, styles.marginLeft16]}
        />
      </View>
      {item.itemName !== 'Labels.myAccount.deleteMyAccount' ? (
        <RightArrow size={Spacing.large3} color={Color.white} />
      ) : null}
    </TouchableOpacity>
  );
};

export default RenderAccountSettings;
