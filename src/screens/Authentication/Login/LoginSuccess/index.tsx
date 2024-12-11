import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { Text as RNText } from 'react-native';
import { ButtonRole, Color } from '../../../../constants/common';
import {
  BOTTOM_TAB,
  FIND_CONTACTS,
  LOGIN_SUCCESS,
  PERSONAL_INFO,
} from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import {
  allowLocationAccess,
  openPickleballWebsite,
  requestPermission,
} from '../../../../utils/authUtils';
import { Affirmatives } from '@enums/ENUM';
import { navigate, replace } from '@utils/navUtils';
import { resetState } from '@redux/reducers/emailVerificationSlice';
import { useDispatch } from 'react-redux';
import LocationModal from '@components/LocationModal';
import { styles } from './styles';
import { useTranslation } from 'react-i18next';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const LoginSuccess = () => {
  const [isVisibleLocationView, setVisibleLocationView] = useState(false);
  const { userData } = useGetUserDetails();
  const userProps = useUserTrackingProps();

  const dispatch = useDispatch();
  const setMyProfile = async () => {
    dispatch(resetState());
    const isLocationPermission = await requestPermission();
    if (isLocationPermission === Affirmatives.NO) {
      navigateToStep1();
    } else if (!isLocationPermission) {
      setVisibleLocationView(true);
    } else {
      navigateToStep1();
    }
  };
  const { t } = useTranslation();

  const openPickleball = () => openPickleballWebsite();
  const doThisLater = () => {
    replace(BOTTOM_TAB);
  };

  const handleMayBeLater = () => {
    setVisibleLocationView(false);
    navigateToStep1();
  };

  const handleAllow = async () => {
    if (allowLocationAccess({ navigateToStep1 })) {
      setVisibleLocationView(false);
    }
  };
  const navigateToStep1 = () => {
    navigate(FIND_CONTACTS);
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: LOGIN_SUCCESS,
    });
  };

  const renderModalView = () => (
    <LocationModal
      handleMayBeLater={handleMayBeLater}
      handleAllow={handleAllow}
    />
  );

  return (
    <ImageBackground>
      <View style={styles.container}>
        <RNText style={globalStyles.primaryText}>
          {t('Labels.authentication.Welcome_User') +
            ` ${userData ? userData?.first_name : ''}!`}
        </RNText>
        <TextWrapper style={styles.contentSpace} />
        <Text
          style={globalStyles.subHeading}
          content={t('Labels.authentication.Login_Success_Note')}
          links={[
            {
              text: t('Labels.common.Pickleball_Url'),
              onPress: openPickleball,
              style: [globalStyles.subHeading, { color: Color.arcticLime }],
            },
          ]}
        />
        <TextWrapper style={styles.spaceStyle} />
        <Button
          onPress={() => setMyProfile()}
          color={Color.chineseBlack}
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
      {isVisibleLocationView ? renderModalView() : null}
    </ImageBackground>
  );
};

export default LoginSuccess;
