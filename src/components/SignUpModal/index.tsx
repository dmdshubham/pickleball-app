import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, FontSizes, Fonts, Percentages } from '@constants/common';
import ModalView from '@components/ModalView';
import { SignUpModalListProps } from './Types/types';
import { replace } from '@utils/navUtils';
import { LOGIN_WELCOME } from '@constants/screens';
import { unAuthUser } from '@redux/reducers/authRoles';
import { useDispatch } from 'react-redux';
import { CrossIcon, LoginButtonIcon, LoginRequireImg } from '@assets/images';
import TouchableOpacity from '@components/Touchable';
import Button from '@components/Button';
import { useTheme } from '@styles/theme/ThemeProvider';

const SignUpModal = ({ handleClose, handleSignUp }: SignUpModalListProps) => {
  const dispatch = useDispatch();
  const { theme } = useTheme();
  const onPressSignup = () => {
    handleClose();
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  };
  return (
    <ModalView fromSignup={true}>
      <View style={styles.centeredView}>
        <View style={styles.topImg}>
          <LoginRequireImg />
        </View>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <TouchableOpacity onPress={handleClose} style={styles.crossIcon}>
              <CrossIcon />
            </TouchableOpacity>
            <Text
              content={'Labels.homeFeed.Login_To_Continue'}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              style={styles.title}
            />
            <Text
              content={'Labels.homeFeed.Login_To_Access'}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              style={styles.subHead}
            />
            <View style={styles.btnLogin}>
              <Button
                sideImageComponent={
                  <LoginButtonIcon color={theme.colors.text} />
                }
                titleStyle={styles.LoginButtonIconStyle}
                onPress={onPressSignup}
                width={Percentages.percent48}
                title={'Buttons.LOGIN'}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
              />
              <Button
                onPress={onPressSignup}
                width={Percentages.percent48}
                title={'Buttons.SIGN_UP'}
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
export default SignUpModal;
