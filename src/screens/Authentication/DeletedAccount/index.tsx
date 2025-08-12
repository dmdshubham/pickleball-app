import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import { ButtonRole, Percentages } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { View } from 'react-native';
import { createStyles } from './styles';
import { commonStyles } from '@styles/globalStyles';
import { goBack, navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import TouchableOpacity from '@components/Touchable';
import { useDispatch } from 'react-redux';
import { guestUser } from '@redux/reducers/authRoles';
import { Links } from '@constants/links';

const DeletedAccount = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const dispatch = useDispatch();
  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <Text
          style={styles.heading}
          content="Labels.authentication.deletedAccountHeading"
        />
        <Text
          style={styles.message}
          content="Labels.authentication.deletedAccountMessage"
        />
        <Button
          title="Buttons.UPDATE"
          onPress={() => navigate(WEBVIEW, { url: Links.Pickleball_Players })}
          role={ButtonRole.primary}
          width={Percentages.hundred}
          style={globalStyles.marginBottom16}
        />
        <Button
          title="Buttons.CLOSE"
          onPress={goBack}
          role={ButtonRole.transparentContainerYellow}
          width={Percentages.hundred}
          style={globalStyles.marginBottom16}
        />
        <TouchableOpacity onPress={() => dispatch(guestUser())}>
          <Text
            style={styles.footerTxt}
            content="Labels.authentication.continueGuest"
          />
        </TouchableOpacity>
      </View>
    </CommonSafeAreaView>
  );
};
export default DeletedAccount;
