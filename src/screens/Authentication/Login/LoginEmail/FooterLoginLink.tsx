import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';

interface LoginFooterLinkProps {
  openPickleball: () => void;
  openSignUpScreen: () => void;
}

const LoginFooterLink = ({
  openPickleball,
  openSignUpScreen,
}: LoginFooterLinkProps) => {
  const { t } = useTranslation();
  return (
    <View>
      <TextWrapper style={styles.footer}>
        <Text
          content={t('Labels.authentication.Dont_Have_Account')}
          style={globalStyles.secondaryText}
          links={[
            {
              text: t('Labels.common.Pickleball_Url'),
              onPress: openPickleball,
              style: { color: Color.arcticLime },
            },
            {
              text: t('Labels.common.Sign_Up'),
              onPress: openSignUpScreen,
              style: { color: Color.arcticLime },
            },
          ]}
        />
      </TextWrapper>
    </View>
  );
};
export default LoginFooterLink;
