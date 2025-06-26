import { RightArrow } from '@assets/images';
import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import { commonStyles } from '@styles/globalStyles';
import { Color, Spacing } from '@constants/common';
import { LightTheme } from '@styles/theme/theme';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(LightTheme);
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
      {/* {item.itemName !== 'Labels.myAccount.deleteMyAccount' ? ( */}
      <RightArrow size={Spacing.large3} color={theme.colors.text} />
      {/* ) : null} */}
    </TouchableOpacity>
  );
};

export default RenderAccountSettings;
