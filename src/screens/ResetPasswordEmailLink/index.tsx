import ImageBackground from '@components/ImageBackground';
import { View } from 'react-native';
import { createStyles, styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Color } from '@constants/common';
import Button from '@components/Button';
import ResetPasswordEmailLinkHeader from './EmailLinkHeader';
import EmailLinkResetMessage from './EmailLinkResetMessage';
import EmailLinkSigninMessage from './EmailLinkSigninMessage';
import EmailExample from './EmailExample';
import EmailLinkFooter from './EmailLinkFooter';
import { ResetPasswordEmailLinkProps } from './types';
import { navigate } from '@utils/navUtils';
import { openInbox } from 'react-native-email-link';
import { useTheme } from '@styles/theme/ThemeProvider';
export let emailId = '';
const ResetPasswordEmailLink = ({ route }: ResetPasswordEmailLinkProps) => {
  const {
    params: { email, resetPassword },
  } = route;
  emailId = email;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ImageBackground>
      <View style={styles.container}>
        <ResetPasswordEmailLinkHeader />
        {resetPassword ? <EmailLinkResetMessage /> : <EmailLinkSigninMessage />}
        <TextWrapper style={styles.spaceStyle} />
        <EmailExample email={email} />
        <TextWrapper style={styles.spaceStyle} />
        <Button
          onPress={() => openInbox()}
          color={theme.colors.textActive}
          title={'Buttons.OPEN_EMAIL_APP'}
          role={ButtonRole.primary}
        />
        <TextWrapper style={styles.spaceStyle} />
        <EmailLinkFooter />
      </View>
    </ImageBackground>
  );
};

export default ResetPasswordEmailLink;
