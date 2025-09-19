import { View } from 'react-native';
import Text from '@components/Text';
import { ButtonRole, FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import { goBack } from '@utils/navUtils';
import { CrossIcon } from '@assets/images';
import TouchableOpacity from '@components/Touchable';
import Button from '@components/Button';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import { SignUpModalListProps } from '@components/SignUpModal/Types/types';

const GlobalToastWith2Buttons = ({ handleClose }: SignUpModalListProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const onPressSignup = () => {
    handleClose();
    goBack();
  };
  return (
    <ModalView showBlurBackground={true}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <View style={styles.btnLogin}>
              <Text
                content={'Labels.gameInvite.playersAdded successfully'}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium3}
              />
              <TouchableOpacity onPress={handleClose} style={styles.crossIcon}>
                <CrossIcon />
              </TouchableOpacity>
            </View>

            <Text
              content={'Labels.gameInvite.WouldYouLikeContinue'}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              style={styles.subHead}
            />
            <View style={styles.buttonView}>
              <Button
                onPress={onPressSignup}
                style={styles.buttonWidth}
                title={'Buttons.NO_IM_DONE'}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.textActive}
              />
              <Button
                onPress={handleClose}
                style={styles.buttonWidth}
                title={'Buttons.YES_ADD_MORE'}
                role={ButtonRole.primary}
                color={theme.colors.textActive}
              />
            </View>
          </View>
        </View>
      </View>
    </ModalView>
  );
};
export default GlobalToastWith2Buttons;
