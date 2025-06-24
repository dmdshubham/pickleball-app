import {
  ButtonRole,
  Color,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { createStyles } from './styles';
import { Image, View } from 'react-native';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import Button from '@components/Button';
import { extractAddress } from '@utils/commonUtils';
import TouchableOpacity from '@components/Touchable';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { push } from '@utils/navUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

interface ListComponentProps {
  item: { name: string; imageUrl?: string; date: string; address: string };
  button1Title: string;
  button2Title: string;
  onPressButton1: () => void;
  onPressButton2: () => void;
}

const ListComponent = ({
  item,
  button1Title,
  button2Title,
  onPressButton1,
  onPressButton2,
}: ListComponentProps) => {
  const { theme, themeMode } = useTheme();
  const styles = createStyles(theme);

  const openUserDetails = () => {
    push(USER_PROFILE_OTHER, {
      userId: item.uuid,
    });
  };
  return (
    <TouchableOpacity onPress={openUserDetails} style={styles.container}>
      <View style={styles.imageView}>
        {item?.profile_image ? (
          <Image
            source={{ uri: item.profile_image }}
            resizeMode={ResizeMode.cover}
            style={styles.userImageUrl}
          />
        ) : (
          <Image
            source={CHAT_USER_DEFAULT_PIC}
            resizeMode={ResizeMode.cover}
            style={styles.userImageUrl}
          />
        )}
      </View>
      <View style={styles.marginLeft16}>
        <Text
          style={styles.textStyle}
          content={`${item.first_name} ${item.last_name}`}
        />
        <Text style={styles.locStyle} content={extractAddress(item)} />
        <View style={[styles.btnContainer, { marginTop: Spacing.small2 }]}>
          <Button
            title={button1Title}
            role={ButtonRole.primary}
            onPress={onPressButton1}
            style={styles.btnStyle}
            titleStyle={[
              styles.textStyle,
              theme.dark ? { color: Color.black } : { color: Color.white },
            ]}
          />
          <Button
            title={button2Title}
            role={ButtonRole.transparentContainerYellow}
            onPress={onPressButton2}
             titleStyle={[
              styles.textStyle,
              theme.dark ? { color: Color.white } : { color: Color.black },
            ]}
            style={[styles.btnStyle, { marginLeft: Spacing.medium2 }]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default ListComponent;
