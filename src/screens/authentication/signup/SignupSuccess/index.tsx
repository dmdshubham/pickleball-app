import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { ButtonRole, Color, FontSizes, FontWeight, Fonts } from '../../../../constants/common';
import { allowLocationAccess, openPickleballWebsite, requestPermission } from '../../../../utils/authUtils';
import { Buttons, Labels } from '../../../../constants/labels';
import TextWrapper from '../../../../components/TextWrapper';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { STEP_ONE } from '../../../../constants/screens';
import ModalView from '../../../../components/ModalView';
import LocationModal from '../../../../components/LocationModal';
import { Links } from '@constants/links';

const SignupSuccess = () => {
  const [isLocationPermissionGranted,setLocationPermissionGranted] = useState('no');
  const [isVisibleLocationView,setVisibleLocationView] = useState(false);

  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    permission();
  },[]);

  const permission = async () => {
    const isLocationPermission = await requestPermission();
    setLocationPermissionGranted(isLocationPermission);
  };

  const setMyProfile = async() => {
    if(await permission() === 'no') {
      navigateToStep1();
    } else if(!isLocationPermissionGranted) {
      setVisibleLocationView(true); 
    } else {
      navigateToStep1();
    }
  };

  const navigateToStep1 = () => {
    navigation.navigate(STEP_ONE);
  };

  const handleMayBeLater = () => {
    setVisibleLocationView(false);
    navigateToStep1();
  };
  
  const handleAllow = async() => {
    if(allowLocationAccess()) {
      setVisibleLocationView(false);
    }
  };

  const renderModalView = () => (
    <>
      <LocationModal handleMayBeLater={handleMayBeLater} handleAllow={handleAllow}/>
    </>
  );

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text style={globalStyles.primaryText} content={Labels.authentication.Welcome} />
        <TextWrapper>
          <Text
            content={Labels.authentication.Account_Created}
            links={[
              {
                text: Links.Pickleball_Url,
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime },
              },

            ]}
          />
        </TextWrapper>
        <Button onPress={() => setMyProfile()} title={Buttons.SET_UP_PROFILE} role={ButtonRole.primary} />
        <TextWrapper style={globalStyles.footer}>
          <Text
            content={Labels.common.Do_Later}
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.medium}
            links={[
              {
                text: Labels.common.Do_Later,
                onPress: () => { },
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </TextWrapper>
      </View>
      {isVisibleLocationView ? 
        <ModalView>
          {renderModalView()}
        </ModalView> : null }
    </ImageBackground>
  );
};

export default SignupSuccess;
