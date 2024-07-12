import React, { ReactNode, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FlexDirection, FontSizes, FontWeight, Fonts, Keys, Percentages, Spacing } from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { STEP_ONE } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Onboarding } from '../../../constants/labels';
import { allowLocationAccess, openPickleballWebsite, retrieveData } from '../../../utils/authUtils';
import { Chat, Map, Singles } from '../../../assets/images';
import OnboardingFooter from '../../../components/Footer/Onboarding';
import ModalView from '../../../components/ModalView';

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

  const permission = async() => {
    const isLocationPermission = await retrieveData(Keys.LOCATION_PERMISSION);
    setLocationPermissionGranted(isLocationPermission);
    return isLocationPermission;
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

  const renderPoints = (text: string, image: ReactNode) => {
    return (
      <View style={[styles.points, globalStyles.marginBottom11]} >
        {image}
        <Text content={text} style={[globalStyles.normalText, globalStyles.marfinLeft8]}/>
      </View>
    );
  };
  const renderModalView = () => (
    <View style={styles.centeredView}>
      <View style={styles.modalView}>
        <Text content={Onboarding.Allow_Access_To_Your_Location} style={[globalStyles.primaryText, styles.extraStyle]} />
        <Text content={Onboarding.Without_Location_Access} style={[globalStyles.subHeading, globalStyles.marginBottom16 ]}/>
        <Text content={Onboarding.We_Use_Your_Location} style={[globalStyles.header2, globalStyles.marginBottom11]}/>
        {renderPoints(Onboarding.Find_Games_Near, <Singles />)}
        {renderPoints(Onboarding.Find_Courts_Near, <Map />)}
        {renderPoints(Onboarding.Find_Groups_Chats_Near, <Chat />)}
      </View>
      <OnboardingFooter
        backTitle={Buttons.MAY_BE_LATER}
        nextTitle={Buttons.ALLOW}
        onBackPress={handleMayBeLater}
        onNextPress={handleAllow}
      />
    </View>
  );
  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text style={globalStyles.primaryText} content={`${Labels.Welcome_User} ${userName}!`} />
        <TextWrapper style={styles.contentSpace}/>
        <Text style={globalStyles.subHeading} content={Labels.Login_Success_Note} 
          links={[
            {
              text: Labels.Pickleball_Url,
              onPress: openPickleball,
              style: [globalStyles.subHeading, { color: Color.arcticLime }],
            }
          ]} />
        <TextWrapper style={styles.spaceStyle}/>
        <Button 
          onPress={() => setMyProfile()} color={ Color.chineseBlack} title={Buttons.SET_UP_PROFILE} role={ButtonRole.primary} />
        <TextWrapper style={styles.spaceStyle}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Do_Later}
            style={styles.doThisLater}
            links={[
              {
                text: Labels.Do_Later,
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
    marginBottom: 0
  },
  contentSpace: {
    marginTop: Spacing.small4,
    marginBottom: 0
  },
  doThisLater: {
    fontFamily: Fonts.workSans,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    color: Color.arcticLime
  },
  centeredView: {
    flex: 1,
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
    opacity: 0.85,
    backgroundColor: Color.dimGray,
  },
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    padding: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    paddingBottom: 80
  },
  extraStyle: {
    marginBottom: Spacing.medium4,
    width: Percentages.percent80
  },
  points: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  }
});

export default LoginSuccess;
