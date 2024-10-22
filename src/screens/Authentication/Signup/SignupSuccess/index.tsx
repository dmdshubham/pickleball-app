import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { Color } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import TextWrapper from '../../../../components/TextWrapper';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

const SignupSuccess = () => {
  const { loading } = useSelector(state => state.reducer.emailVerification);
  const { t } = useTranslation();
  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text
          style={globalStyles.primaryText}
          content={'Labels.authentication.Welcome'}
        />
        <ActivityIndicatorComponent visible={loading} />
        <TextWrapper>
          <Text
            content={t('Labels.authentication.Account_Created')}
            links={[
              {
                text: t('Labels.common.Pickleball_Url'),
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </TextWrapper>
        <Text
          style={[globalStyles.secondaryText, globalStyles.marginBottom8]}
          content={'Labels.authentication.Go_To_Login_Message'}
        />
        <TextWrapper style={globalStyles.footer} />
      </View>
    </ImageBackground>
  );
};

export default SignupSuccess;
