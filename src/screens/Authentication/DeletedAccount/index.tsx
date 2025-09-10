import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  DateFormat,
  DeletedAccountDate,
  Percentages,
} from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { Linking, View } from 'react-native';
import { createStyles } from './styles';
import { commonStyles } from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import TouchableOpacity from '@components/Touchable';
import { useDispatch } from 'react-redux';
import { guestUser } from '@redux/reducers/authRoles';
import { Links } from '@constants/links';
import { useEffect, useState } from 'react';
import { getSub } from '@utils/storageUtils';
import Config from 'react-native-config';
import { t } from 'i18next';
import moment from 'moment';

const DeletedAccount = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const dispatch = useDispatch();
  const [subToken, setSubToken] = useState<string | null>(null);
  useEffect(() => {
    const getSubToken = async () => {
      const sub = await getSub();
      setSubToken(sub);
    };
    getSubToken();
  }, []);

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <Text
          style={styles.heading}
          content={'Labels.authentication.deletedAccountHeading'}
        />
        <Text
          style={styles.message}
          content={t('Labels.authentication.deletedAccountMessage').replace(
            '{date}',
            moment(DeletedAccountDate.date_removed).format(
              DateFormat.MMM_DD_YYYY,
            ),
          )}
        />
        <Button
          title="Buttons.UPDATE"
          onPress={() => {
            Linking.openURL(
              `${Config.REVOKE_DELETED_ACCOUNT}/players/${subToken}/profile/app-access/`,
            );
            setTimeout(() => {
              goBack();
            }, 2000);
          }}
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
