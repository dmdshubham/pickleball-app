import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import globalStyles from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';

const EmailLinkFooter = ({ handleOnPress }: { handleOnPress?: () => void }) => {
  const { t } = useTranslation();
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
