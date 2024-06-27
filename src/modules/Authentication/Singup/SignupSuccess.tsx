import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { ButtonRole, Color, FontSizes, FontWeight, Fonts } from '../../../constants/common';
import { openPickleballWebsite } from '../../../utils/authUtils';
import { Buttons, Labels } from '../../../constants/labels';
import TextWrapper from '../../../components/TextWrapper';

const SignupSuccess = () => {
  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text style={globalStyles.primaryText} content={Labels.Welcome} />
        <TextWrapper>
          <Text
            content={Labels.Account_Created}
            links={[
              {
                text: Labels.Pickleball_Com,
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime },
              },

            ]}
          />
        </TextWrapper>
        <Button onPress={() => { }} title={Buttons.SET_UP_PROFILE} role={ButtonRole.primary} />
        <TextWrapper style={globalStyles.footer}>
          <Text
            content={Labels.Do_Later}
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.medium}
            links={[
              {
                text: Labels.Do_Later,
                onPress: () => { },
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default SignupSuccess;
