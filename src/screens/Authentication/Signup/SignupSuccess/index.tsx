import React, { useEffect } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { Color } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { Labels } from '../../../../constants/labels';
import TextWrapper from '../../../../components/TextWrapper';
import { useEmailVarification } from '@redux/hooks/useEmailVarification';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const SignupSuccess = () => {
  const { loading } = useEmailVarification();
  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text
          style={globalStyles.primaryText}
          content={Labels.authentication.Welcome}
        />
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
        <Text
          style={[globalStyles.secondaryText, globalStyles.marginBottom8]}
          content={Labels.authentication.Go_To_Login_Message}
        />
        <TextWrapper style={globalStyles.footer} />
      </View>
    </ImageBackground>
  );
};

export default SignupSuccess;
