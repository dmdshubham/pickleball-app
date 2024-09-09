import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { ButtonRole, Color, FontSizes, Fonts } from '../../../../constants/common';
import { allowLocationAccess, openPickleballWebsite, requestPermission } from '../../../../utils/authUtils';
import { Buttons, Labels } from '../../../../constants/labels';
import TextWrapper from '../../../../components/TextWrapper';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { BOTTOM_TAB, LOGIN_IN, PERSONAL_INFO } from '../../../../constants/screens';
import ModalView from '../../../../components/ModalView';
import LocationModal from '../../../../components/LocationModal';
import { replace } from '@utils/navUtils';

const SignupSuccess = () => {
  const [isVisibleLocationView,setVisibleLocationView] = useState(false);

  const navigation = useNavigation<NavigationProp>();

  // It will be update once deeplinking implemented 

  // const setMyProfile = async() => {
  //   const isLocationPermission = await requestPermission();
  //   if(isLocationPermission === Affirmatives.NO) {
  //     navigateToStep1();
  //   } else if(!isLocationPermission) {
  //     setVisibleLocationView(true);
  //   } else {
  //     navigateToStep1();
  //   }
  // };

  const handleMayBeLater = () => {
    setVisibleLocationView(false);
    navigateToStep1();
  };
  
  const handleAllow = async() => {
    if(allowLocationAccess()) {
      setVisibleLocationView(false);
      navigateToStep1();
    }
  };
  const navigateToStep1 = () => navigation.navigate(PERSONAL_INFO);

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
                text: Labels.common.Pickleball_Url,
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime },
              },

            ]}
          />
        </TextWrapper>
        <Text style={[globalStyles.secondaryText, globalStyles.marginBottom8]} content={Labels.authentication.Go_To_Login_Message} />

        <Button onPress={() => navigation.navigate(LOGIN_IN)} title={Buttons.GO_TO_LOGIN} role={ButtonRole.primary} />
        <TextWrapper style={globalStyles.footer}>
          <Text
            content={Labels.common.Do_Later}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            links={[
              {
                text: Labels.common.Do_Later,
                onPress: () => replace(BOTTOM_TAB),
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
