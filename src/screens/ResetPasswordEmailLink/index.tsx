import ImageBackground from '@components/ImageBackground';
import { View } from 'react-native';
import { styles } from './styles';
import { Buttons } from '@constants/labels';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Color } from '@constants/common';
import Button from '@components/Button';
import ResetPasswordEmailLinkHeader from './EmailLinkHeader';
import EmailLinkResetMessage from './EmailLinkResetMessage';
import EmailLinkSigninMessage from './EmailLinkSigninMessage';
import EmailExample from './EmailExample';
import EmailLinkFooter from './EmailLinkFooter';
import { ResetPasswordEmailLinkProps } from './types';

const ResetPasswordEmailLink = ({ route }: ResetPasswordEmailLinkProps) => {
  const {
    params: { resetPassword },
  } = route;
  return (
    <ImageBackground>
      <View style={styles.container}>
        <ResetPasswordEmailLinkHeader />
        {resetPassword ? <EmailLinkResetMessage /> : <EmailLinkSigninMessage />}
        <TextWrapper style={styles.spaceStyle} />
        <EmailExample />
        <TextWrapper style={styles.spaceStyle} />
        <Button
          onPress={() => {}}
          color={Color.chineseBlack}
          title={Buttons.OPEN_EMAIL_APP}
          role={ButtonRole.primary}
        />
        <TextWrapper style={styles.spaceStyle} />
        <EmailLinkFooter />
      </View>
    </ImageBackground>
  );
};

export default ResetPasswordEmailLink;
