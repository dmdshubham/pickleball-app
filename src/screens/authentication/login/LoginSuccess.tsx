import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, FontWeight, Fonts, Spacing } from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { STEP_ONE } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels } from '../../../constants/labels';
import { allowLocationAccess, openPickleballWebsite, requestPermission, retrieveData } from '../../../utils/authUtils';
import ModalView from '../../../components/ModalView';
import LocationModal from '../../../components/LocationModal';
import { Links } from '@constants/links';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginSuccess = () => {
  const [isVisibleLocationView,setVisibleLocationView] = useState(false);
  const [isLocationPermissionGranted,setLocationPermissionGranted] = useState('no');
  const navigation = useNavigation<NavigationProp>();
  const userName = 'Camilia'; // temprary username 
  // NOTE: need to remove this static data while functionality integration
  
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

  const openPickleball = () => openPickleballWebsite();
  const doThisLater = () => {
    //do this later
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
  const navigateToStep1 = () => {
    navigation.navigate(STEP_ONE);
  };
 
  const renderModalView = () => (
    <>
      <LocationModal handleMayBeLater={handleMayBeLater} handleAllow={handleAllow}/>
    </>
  );
  
  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text style={globalStyles.primaryText} content={`${Labels.authentication.Welcome_User} ${userName}!`} />
        <TextWrapper style={styles.contentSpace}/>
        <Text style={globalStyles.subHeading} content={Labels.authentication.Login_Success_Note} 
          links={[
            {
              text: Links.Pickleball_Url,
              onPress: openPickleball,
              style: [globalStyles.subHeading, { color: Color.arcticLime }],
            }
          ]} />
        <TextWrapper style={styles.spaceStyle}/>
        <Button 
          onPress={() => setMyProfile()} color={Color.chineseBlack} title={Buttons.SET_UP_PROFILE} role={ButtonRole.primary} />
        <TextWrapper style={styles.spaceStyle}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.common.Do_Later}
            style={styles.doThisLater}
            links={[
              {
                text: Labels.common.Do_Later,
                onPress: doThisLater,
                style: styles.doThisLater,
              }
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
    marginBottom: Spacing.xxSmall
  },
  doThisLater: {
    fontFamily: Fonts.workSans,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    color: Color.arcticLime
  },
 
});

export default LoginSuccess;
