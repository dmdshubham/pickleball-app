import Text from '@components/Text';
import { createStyles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { commonStyles } from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

const EmailLinkFooter = ({ handleOnPress }: { handleOnPress?: () => void }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  return (
    <TextWrapper style={styles.footer}>
      <Text
        content={t('Labels.resetPassword.Did_Not_Receive_Email')}
        style={globalStyles.secondaryText}
        links={[
          {
            text: t('Labels.resetPassword.Click_To_Resend'),
            onPress: () => {
              handleOnPress ? handleOnPress() : null;
            },
            style: styles.doThisLater,
          },
        ]}
      />
    </TextWrapper>
  );
};
export default EmailLinkFooter;
