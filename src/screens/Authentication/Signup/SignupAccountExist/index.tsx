import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  Alignment,
  ButtonRole,
  Color,
  FontSizes,
  Fonts,
} from '../../../../constants/common';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import { SIGNUP_EMAIL } from '../../../../constants/screens';
import { baseTextStyle } from '../../../../components/Footer';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { Links } from '@constants/links';
import { styles } from './styles';
import { useTranslation } from 'react-i18next';

const SignupAccountExist = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const openPickleballDotCom = () => openPickleballWebsite();
  const { email } = route.params;
  const { t } = useTranslation();
  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text
          style={globalStyles.primaryText}
          content={t('Labels.authentication.Account_Exist_I')}
        />
        <TextWrapper>
          <Text
            content={t('Labels.authentication.Account_Exist_II')}
            links={[
              {
                text: t('Labels.common.Pickleball_Url'),
                onPress: openPickleballDotCom,
                style: [{ color: Color.arcticLime }],
              },
            ]}
            fontFamily={Fonts.sfProRegular}
          />
        </TextWrapper>
        <TextWrapper>
          <Text
            content={email}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
        </TextWrapper>
        <TextWrapper>
          <Text
            style={globalStyles.secondaryText}
            content={t('Labels.authentication.Email_Link_Note')}
          />
        </TextWrapper>
        <TextWrapper>
          <Button
            onPress={() => navigation.navigate(SIGNUP_EMAIL)}
            title={'Buttons.SIGNUP_NEW_AC'}
            role={ButtonRole.primary}
          />
        </TextWrapper>
        <TextWrapper style={styles.textWrapper}>
          <Text
            content={t('Labels.authentication.No_Email_Link')}
            fontSize={FontSizes.fontSmall2}
            fontFamily={Fonts.sfProRegular}
            links={[
              {
                text: t('Labels.authentication.Resend'),
                onPress: openPickleballDotCom,
                style: styles.linkStyles,
              },
            ]}
          />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default SignupAccountExist;
