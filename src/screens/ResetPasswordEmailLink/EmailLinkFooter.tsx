import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import globalStyles from '@styles/globalStyles';

const EmailLinkFooter = () => {
  return (
    <TextWrapper style={styles.footer}>
      <Text
        content={'Labels.resetPassword.Did_Not_Receive_Email'}
        style={globalStyles.secondaryText}
        links={[
          {
            text: Labels.resetPassword.Click_To_Resend,
            onPress: () => {},
            style: styles.doThisLater,
          },
        ]}
      />
    </TextWrapper>
  );
};
export default EmailLinkFooter;
