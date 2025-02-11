import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Links } from '@constants/links';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

interface LoginFooterLinkProps {
  openPickleball: () => void;
  openSignUpScreen: () => void;
}

const LoginFooterLink = ({
  openPickleball,
  openSignUpScreen,
}: LoginFooterLinkProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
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
              style: { color: theme.colors.linkColor },
            },
            {
              text: t('Labels.authentication.Reset_Password'),
              onPress: openSignUpScreen,
              style: { color: theme.colors.linkColor },
            },
          ]}
        />
      </TextWrapper>
      <Text content=" " />
    </View>
  );
};
export default LoginFooterLink;
