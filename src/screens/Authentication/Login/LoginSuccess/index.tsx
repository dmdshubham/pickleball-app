import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { resetState } from '@redux/reducers/emailVerificationSlice';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { navigate, replace } from '@utils/navUtils';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import Button from '../../../../components/Button';
import ImageBackground from '../../../../components/ImageBackground';
import Text from '../../../../components/Text';
import TextWrapper from '../../../../components/TextWrapper';
import { ButtonRole } from '../../../../constants/common';
import {
  BOTTOM_TAB,
  FIND_CONTACTS,
  LOGIN_SUCCESS,
} from '../../../../constants/screens';
import { commonStyles } from '../../../../styles/globalStyles';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const LoginSuccess = () => {
  const { userData } = useGetUserDetails();
  const userProps = useUserTrackingProps();

  const dispatch = useDispatch();
  const setMyProfile = async () => {
    dispatch(resetState());
    navigateToStep1();
  };
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  const openPickleball = () => openPickleballWebsite();
  const doThisLater = () => {
    replace(BOTTOM_TAB);
  };

  const navigateToStep1 = () => {
    navigate(FIND_CONTACTS);
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: LOGIN_SUCCESS,
    });
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text
          content={
            t('Labels.authentication.Welcome_User') +
            ` ${userData ? userData?.first_name : ''}!`
          }
          style={globalStyles.primaryText}
        />
        <TextWrapper style={styles.contentSpace} />
        <Text
          style={globalStyles.subHeading}
          content={t('Labels.authentication.Login_Success_Note')}
          links={[
            {
              text: t('Labels.common.Pickleball_Url'),
              onPress: openPickleball,
              style: [
                globalStyles.subHeading,
                { color: theme.colors.linkColor },
              ],
            },
          ]}
        />
        <TextWrapper style={styles.spaceStyle} />
        <Button
          onPress={() => setMyProfile()}
          color={theme.colors.textActive}
          title={'Buttons.SET_UP_PROFILE'}
          role={ButtonRole.primary}
        />
        <TextWrapper style={styles.spaceStyle} />
        <TextWrapper style={styles.footer}>
          <Text
            content={t('Labels.common.Do_Later')}
            style={styles.doThisLater}
            links={[
              {
                text: t('Labels.common.Do_Later'),
                onPress: doThisLater,
                style: styles.doThisLater,
              },
            ]}
          />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default LoginSuccess;
