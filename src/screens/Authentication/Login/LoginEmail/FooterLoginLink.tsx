import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface LoginFooterLinkProps {
  openPickleball: () => void;
  openSignUpScreen: () => void;
}

const LoginFooterLink = ({
  openPickleball,
  openSignUpScreen,
}: LoginFooterLinkProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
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
              style: { color: theme.colors.linkColor },
            },
            {
              text: t('Labels.common.Sign_Up'),
              onPress: openSignUpScreen,
              style: { color: theme.colors.linkColor },
            },
          ]}
        />
      </TextWrapper>
    </View>
  );
};
export default LoginFooterLink;
