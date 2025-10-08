import { View } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import { SignUpModalListProps } from './Types/types';
import { replace } from '@utils/navUtils';
import { LOGIN_WELCOME } from '@constants/screens';
import { unAuthUser } from '@redux/reducers/authRoles';
import { useDispatch } from 'react-redux';
import { CrossIcon, LoginRequireImg } from '@assets/images';
import TouchableOpacity from '@components/Touchable';
import Button from '@components/Button';
import { useTheme } from '@styles/theme/ThemeProvider';
import { openPickleballWebsite } from '@utils/authUtils';
import { useTranslation } from 'react-i18next';

const SignUpModal = ({
  handleClose,
  handleSignUp,
  isFromLogin = false,
  handleContinueOnLogin,
}: SignUpModalListProps) => {
  const dispatch = useDispatch();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { t } = useTranslation();

  const onPressSignup = () => {
    handleClose();
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  };

  const handleContinue  = () => {
    handleContinueOnLogin?.();
    handleClose();
  };
  return (
    <ModalView fromSignup={true} showBlurBackground={true}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <View style={styles.btnLogin}>
              <Text
                content={
                  isFromLogin
                    ? 'Login Required'
                    : 'Labels.homeFeed.Login_To_Continue'
                }
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium3}
                style={styles.title}
              />
              <TouchableOpacity onPress={handleClose} style={styles.crossIcon}>
                <CrossIcon />
              </TouchableOpacity>
            </View>
            <View style={styles.topImg}>
              <LoginRequireImg />
            </View>
            <Text
              content={
                isFromLogin
                  ? 'Game Maker app is powered by Pickleball.com. Please login with your pickleball.com account.'
                  : 'Labels.homeFeed.Login_To_Access'
              }
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              style={styles.subHead}
              links={[
                {
                  text: t('Pickleball.com'),
                  onPress: openPickleballWebsite,
                  style: { color: theme.colors.primary, fontFamily: Fonts.workSansMedium},
                },
              ]}
            />
            <Button
              onPress={isFromLogin ? handleContinue : onPressSignup}
              title={'Buttons.CONTINUE'}
              role={ButtonRole.primary}
              color={theme.colors.textActive}
            />
          </View>
        </View>
      </View>
    </ModalView>
  );
};
export default SignUpModal;
