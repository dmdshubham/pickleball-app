import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';

interface FooterSignupLinkProps {
  openPickleballWebsite: () => void;
  openSignUpScreen: () => void;
}

const FooterSignupLink = ({
  openPickleballWebsite,
  openSignUpScreen,
}: FooterSignupLinkProps) => {
  const { t } = useTranslation();
  return (
    <TextWrapper style={styles.footer}>
      <Text
        content={t('Labels.common.Account_Exist')}
        style={globalStyles.secondaryText}
        links={[
          {
            text: t('Labels.common.Pickleball_Url'),
            onPress: openPickleballWebsite,
            style: { color: Color.arcticLime },
          },
          {
            text: t('Labels.common.Log_In'),
            onPress: openSignUpScreen,
            style: { color: Color.arcticLime },
          },
        ]}
      />
    </TextWrapper>
  );
};
export default FooterSignupLink;
