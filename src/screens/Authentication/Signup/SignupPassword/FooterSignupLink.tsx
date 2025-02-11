import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

interface FooterSignupLinkProps {
  openPickleballWebsite: () => void;
  openSignUpScreen: () => void;
}

const FooterSignupLink = ({
  openPickleballWebsite,
  openSignUpScreen,
}: FooterSignupLinkProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  return (
    <TextWrapper style={styles.footer}>
      <Text
        content={t('Labels.common.Account_Exist')}
        style={globalStyles.secondaryText}
        links={[
          {
            text: t('Labels.common.Pickleball_Url'),
            onPress: openPickleballWebsite,
            style: { color: theme.colors.linkColor },
          },
          {
            text: t('Labels.common.Log_In'),
            onPress: openSignUpScreen,
            style: { color: theme.colors.linkColor },
          },
        ]}
      />
    </TextWrapper>
  );
};
export default FooterSignupLink;
