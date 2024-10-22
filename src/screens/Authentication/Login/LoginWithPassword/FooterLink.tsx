import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { Links } from '@constants/links';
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
      <TextWrapper style={styles.spaceStyle} />
      <TextWrapper style={styles.footer}>
        <Text
          content={t('Labels.authentication.Reset_Password_Note')}
          style={globalStyles.secondaryText}
          links={[
            {
              text: Links.Pickleball_Url,
              onPress: openPickleball,
              style: { color: Color.arcticLime },
            },
            {
              text: t('Labels.authentication.Reset_Password'),
              onPress: openSignUpScreen,
              style: { color: Color.arcticLime },
            },
          ]}
        />
      </TextWrapper>
      <Text content=" " />
    </View>
  );
};
export default LoginFooterLink;
