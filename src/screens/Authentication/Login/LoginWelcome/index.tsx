import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import { commonStyles } from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Height,
  Opacity,
  Percentages,
} from '../../../../constants/common';
import { LOGIN_WELCOME } from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { SPLASH_IMAGE, SPLASH_IMAGE_LIGHT } from '../../../../assets/images';
import { createStyles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { guestUser } from '@redux/reducers/authRoles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTranslation } from 'react-i18next';
import {
  sendDeviceInfoEvent,
  sendNetworkInfo,
  sendTimeZoneInfo,
} from '@analytics/analytics';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useTheme } from '@styles/theme/ThemeProvider';
import { useAuthNavigation } from '@redux/hooks/useAuthNavigation';
import { useAuth } from '@redux/hooks/useAuth';
import GameMakerLogo from '@assets/images/gameMakerLogo';
import { setSub } from '@utils/storageUtils';
import SignUpModal from '@components/SignUpModal';
import { isAndroid } from '@constants/platform';

const LoginWelcome = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { loading } = useSelector(state => state.reducer.emailVerification);
  const userProps = useUserTrackingProps();
  const { theme } = useTheme();
  const [showGuestModal, setShowGuestModal] = useState(false);

  const {
    ssoLogin,
    ssoLoading,
    loading: loginLoading,
    authData,
    status,
  } = useAuth();

  useAuthNavigation(authData);

  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);

  useEffect(() => {
    sendDeviceInfoEvent();
    sendNetworkInfo();
    sendTimeZoneInfo();
  }, []);

  const signUp = () => {
    ssoLogin();
    amplitudeTrackEvent(amplitudeEvents.SIGNUP_CLICK, userProps, {
      screenName: LOGIN_WELCOME,
    });
  };
  const login = () => {
    setSub('');
    isAndroid ? setShowGuestModal(true) : ssoLogin();
    amplitudeTrackEvent(amplitudeEvents.LOGIN_CLICK, userProps, {
      screenName: LOGIN_WELCOME,
    });
  };
  const explorePickleball = () => {
    dispatch(guestUser());
    amplitudeTrackEvent(amplitudeEvents.EXPLORE_PICKLEBALL, userProps, {
      screenName: LOGIN_WELCOME,
    });
  };
  const openPickleball = () => {
    openPickleballWebsite();
    amplitudeTrackEvent(amplitudeEvents.PICKLEBALL_URL_CLICK, userProps, {
      screenName: LOGIN_WELCOME,
    });
  };

  return (
    <ImageBackground
      image={theme?.dark ? SPLASH_IMAGE : SPLASH_IMAGE_LIGHT}
      startShadow={theme?.dark ? Opacity.opacity5 : 0}
      isWelcome={true}>
      <View style={[styles.container]}>
        <ActivityIndicatorComponent
          visible={loading || loginLoading || ssoLoading}
        />
        <Text
          style={{
            fontFamily: Fonts.workSansSemiBold,
            fontSize: FontSizes.fontLarge2,
            lineHeight: Height.height32,
            color: theme?.dark ? Color.black : Color.white,
          }}
          content={'Labels.authentication.Welcome_to'}
        />
        <GameMakerLogo color={theme?.dark ? null : Color.white} />
        <TextWrapper>
          <Text
            content={'Labels.authentication.Welcome_Note'}
            style={[
              {
                fontFamily: Fonts.interRegular,
                fontSize: FontSizes.fontMedium1,
                lineHeight: Height.height24,
                color: theme?.dark ? Color.black : Color.white,
              },
              styles.paddingHorizontal5,
            ]}
          />
        </TextWrapper>
        <View style={styles.btnLogin}>
          <Button
            titleStyle={styles.LoginButtonIconStyle}
            onPress={login}
            width={Percentages.percent45}
            title={'Buttons.LOGIN'}
            role={ButtonRole.transparentContainerYellow}
            color={theme.colors.textInActive}
            style={theme?.dark ? null : { borderColor: Color.white }}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            onPress={signUp}
            width={Percentages.percent45}
            title={'Buttons.SIGN_UP'}
            role={ButtonRole.primary}
            titleStyle={theme?.dark ? null : { color: Color.iris }}
            style={theme?.dark ? null : { backgroundColor: Color.white }}
          />
        </View>
        <TextWrapper style={styles.spacingBtns} />
        <Button
          onPress={() => explorePickleball()}
          width={Percentages.percent95}
          title={'Buttons.EXPLORE_PICKLEBALL_GO'}
          role={ButtonRole.transparentContainerActive}
          color={theme?.dark ? Color.black : Color.white}
          style={theme?.dark ? null : { borderColor: Color.white }}
        />
        <TextWrapper style={styles.footer}>
          <Text
            content={t('Labels.authentication.Welcome_Footer')}
            style={styles.footerText}
            links={[
              {
                text: t('Labels.common.Pickleball_Url'),
                onPress: openPickleball,
                style: styles.hightlightedText,
              },
            ]}
          />
        </TextWrapper>
         {showGuestModal ? (
            <SignUpModal
              isFromLogin={true}
              handleClose={() => {
                setShowGuestModal(false);
              }} 
              handleContinueOnLogin={() => ssoLogin()}
            />
          ) : null}
      </View>
    </ImageBackground>
  );
};

export default LoginWelcome;
