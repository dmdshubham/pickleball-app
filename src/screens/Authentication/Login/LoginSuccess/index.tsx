import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { ButtonRole, Color } from '../../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { PERSONAL_INFO } from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import { allowLocationAccess, openPickleballWebsite, requestPermission } from '../../../../utils/authUtils';
import ModalView from '../../../../components/ModalView';
import LocationModal from '../../../../components/LocationModal';
import { styles } from './styles';
import { Links } from '@constants/links';
import { useSelector } from 'react-redux';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginSuccess = () => {
  const [isVisibleLocationView,setVisibleLocationView] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const userName = 'Camilia'; // temprary username 

  const setMyProfile = async() => {
    const isLocationPermission = await requestPermission();
    if(!isLocationPermission) {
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
    navigation.navigate(PERSONAL_INFO);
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
          onPress={() => setMyProfile()} color={ Color.chineseBlack} title={Buttons.SET_UP_PROFILE} role={ButtonRole.primary} />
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

export default LoginSuccess;
