import React, { useState } from 'react';
import {  View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { Color} from '../../../../constants/common';
import { allowLocationAccess, openPickleballWebsite } from '../../../../utils/authUtils';
import { Labels } from '../../../../constants/labels';
import TextWrapper from '../../../../components/TextWrapper';
import { PERSONAL_INFO } from '../../../../constants/screens';
import ModalView from '../../../../components/ModalView';
import LocationModal from '../../../../components/LocationModal';
import { navigate } from '@utils/navUtils';
import { useEmailVarification } from '@redux/hooks/useEmailVarification';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const SignupSuccess = () => {
  const [isVisibleLocationView,setVisibleLocationView] = useState(false);
const { loading } = useEmailVarification();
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
  const navigateToStep1 = () => navigate(PERSONAL_INFO);

  const renderModalView = () => (
    <>
      <LocationModal handleMayBeLater={handleMayBeLater} handleAllow={handleAllow}/>
    </>
  );

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text style={globalStyles.primaryText} content={Labels.authentication.Welcome} />
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={loading}
        />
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
        <TextWrapper style={globalStyles.footer}>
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
