import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, FontWeight, Fonts } from '../../../../constants/common';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import { SIGNUP_PASSWORD } from '../../../../constants/screens';
import { baseTextStyle } from '../../../../components/Footer';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { Links } from '@constants/links';

const SignupAccountExist = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const openPickleballDotCom = () => openPickleballWebsite();
  const { email } = route.params;

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text style={globalStyles.primaryText} content={Labels.authentication.Account_Exist_I} />
        <TextWrapper>
          <Text
            content={Labels.authentication.Account_Exist_II}
            links={[
              {
                text: Links.Pickleball_Url,
                onPress: openPickleballDotCom,
                style: { color: Color.arcticLime },
              },
            ]}
            fontFamily={Fonts.sfPro}
          />
        </TextWrapper>
        <TextWrapper>
          <Text
            content={email}
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.medium}>
          </Text>
        </TextWrapper>
        <TextWrapper>
          <Text style={globalStyles.secondaryText} content={Labels.authentication.Email_Link_Note}></Text>
        </TextWrapper>
        <TextWrapper>
          <Button onPress={() => navigation.navigate(SIGNUP_PASSWORD)} title={Buttons.SIGNUP_NEW_AC} role={ButtonRole.primary} />
        </TextWrapper>
        <TextWrapper style={{ alignItems: Alignment.center }}>
          <Text
            content={Labels.authentication.No_Email_Link}
            fontSize={FontSizes.fontSmall2}
            fontFamily={Fonts.sfPro}
            fontWeight={FontWeight.normal}
            links={[
              {
                text: Labels.authentication.Resend,
                onPress: openPickleballDotCom,
                style: { color: Color.arcticLime, ...baseTextStyle },
              },
            ]} />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default SignupAccountExist;
