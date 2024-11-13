import React, { useEffect } from 'react';
import { Alert, Image, Linking, Platform, View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import {
  ButtonRole,
  Color,
  FontSizes,
  Fonts,
  Opacity,
  Percentages,
} from '../../../../constants/common';
import {
  LOGIN_IN,
  SIGNUP_EMAIL,
  BOTTOM_TAB,
  LOGIN_WELCOME,
} from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import {
  BG_LOGIN,
  PICKLEBALL_GO,
  PICKLEBALL_ICON,
  PICKLEBALL_LOGO,
  SPLASH_IMAGE,
} from '../../../../assets/images';
import { styles } from './styles';
import { navigate } from '@utils/navUtils';
import { useDispatch, useSelector } from 'react-redux';
import { guestUser } from '@redux/reducers/authRoles';
import { clearSignupState } from '@redux/reducers/signupSlice';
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
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

const LoginWelcome = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { loading } = useSelector(state => state.reducer.emailVerification);
  const userProps = useUserTrackingProps();

  const requestLocationPermission = async () => {
    const permission = Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    });
    const result = await check(permission);
    if (result === RESULTS.GRANTED) {
      return true;
    } else if (result === RESULTS.DENIED) {
      const requestResult = await request(permission);
      if (requestResult === RESULTS.GRANTED) {
        return true;
      } else {
        return false;
      }
    }
  };

  useEffect(() => {
    sendDeviceInfoEvent();
    sendNetworkInfo();
    sendTimeZoneInfo();
    requestLocationPermission();
  }, []);

  const signUp = () => {
    dispatch(clearSignupState());
    navigate(SIGNUP_EMAIL);
    amplitudeTrackEvent(amplitudeEvents.SIGNUP_CLICK, userProps, {
      screenName: LOGIN_WELCOME
    });
  };
  const login = () => {
    navigate(LOGIN_IN);
    amplitudeTrackEvent(amplitudeEvents.LOGIN_CLICK, userProps, {
      screenName: LOGIN_WELCOME
    });
  };
  const explorePickleball = () => {
    dispatch(guestUser());
    amplitudeTrackEvent(amplitudeEvents.EXPLORE_PICKLEBALL, userProps, {
      screenName: LOGIN_WELCOME
    });
  };
  const openPickleball = () => {
    openPickleballWebsite();
    amplitudeTrackEvent(amplitudeEvents.PICKLEBALL_URL_CLICK, userProps, {
      screenName: LOGIN_WELCOME
    });
  };

  return (
    <ImageBackground image={SPLASH_IMAGE} startShadow={Opacity.opacity5}>
      <View style={styles.container}>
        <ActivityIndicatorComponent visible={loading} />
        <Image source={PICKLEBALL_LOGO} style={styles.alignSelf} />
        <Text
          style={globalStyles.primaryText}
          content={'Labels.authentication.Welcome_to'}
        />
        <Image source={PICKLEBALL_GO} style={styles.pickleballGo} />
        <TextWrapper>
          <Text
            content={'Labels.authentication.Welcome_Note'}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            color={Color.white}
          />
        </TextWrapper>
        <View style={styles.btnLogin}>
          <Button
            image={PICKLEBALL_ICON}
            onPress={login}
            width={Percentages.percent45}
            title={'Buttons.LOGIN'}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            onPress={signUp}
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={'Buttons.SIGN_UP'}
            role={ButtonRole.primary}
          />
        </View>
        <TextWrapper style={styles.spacingBtns} />
        <Button
          onPress={() => explorePickleball()}
          width={Percentages.percent95}
          title={'Buttons.EXPLORE_PICKLEBALL_GO'}
          role={ButtonRole.transparentContainerActive}
          color={Color.white}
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
      </View>
    </ImageBackground>
  );
};

export default LoginWelcome;
