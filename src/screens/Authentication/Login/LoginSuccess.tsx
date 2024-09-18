import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import {
  Alignment,
  ButtonRole,
  Color,
  FontSizes,
  Fonts,
  Spacing,
} from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { BOTTOM_TAB, PERSONAL_INFO } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels } from '../../../constants/labels';
import {
  allowLocationAccess,
  openPickleballWebsite,
  requestPermission,
} from '../../../utils/authUtils';
import ModalView from '../../../components/ModalView';
import LocationModal from '../../../components/LocationModal';
import { Affirmatives } from '@enums/ENUM';
import { navigate } from '@utils/navUtils';
import { resetState } from '@redux/reducers/emailVerificationSlice';
import { useDispatch } from 'react-redux';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginSuccess = () => {
  const [isVisibleLocationView, setVisibleLocationView] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  // const { first_name } = useSelector(state => state?.reducer?.getUserDetails?.userData);
  // ${first_name}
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

  const openPickleball = () => openPickleballWebsite();
  const doThisLater = () => {
    navigate(BOTTOM_TAB);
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
    console.log('inside 1111');

    navigation.navigate(PERSONAL_INFO);
  };

  const renderModalView = () => (
    <>
      <LocationModal
        handleMayBeLater={handleMayBeLater}
        handleAllow={handleAllow}
      />
    </>
  );

  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text
          style={globalStyles.primaryText}
          content={`${Labels.authentication.Welcome_User} !`}
        />
        <TextWrapper style={styles.contentSpace} />
        <Text
          style={globalStyles.subHeading}
          content={Labels.authentication.Login_Success_Note}
          links={[
            {
              text: Labels.common.Pickleball_Url,
              onPress: openPickleball,
              style: [globalStyles.subHeading, { color: Color.arcticLime }],
            },
          ]}
        />
        <TextWrapper style={styles.spaceStyle} />
        <Button
          onPress={() => setMyProfile()}
          color={Color.chineseBlack}
          title={Buttons.SET_UP_PROFILE}
          role={ButtonRole.primary}
        />
        <TextWrapper style={styles.spaceStyle} />
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.common.Do_Later}
            style={styles.doThisLater}
            links={[
              {
                text: Labels.common.Do_Later,
                onPress: doThisLater,
                style: styles.doThisLater,
              },
            ]}
          />
        </TextWrapper>
      </View>
      {isVisibleLocationView ? (
        <ModalView>{renderModalView()}</ModalView>
      ) : null}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    justifyContent: Alignment.flex_end,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center,
  },
  spaceStyle: {
    marginTop: Spacing.large3,
    marginBottom: Spacing.xxSmall,
  },
  contentSpace: {
    marginTop: Spacing.small4,
    marginBottom: Spacing.xxSmall,
  },
  doThisLater: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.arcticLime,
  },
});

export default LoginSuccess;
