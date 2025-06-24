import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { ButtonRole, FlexDirection, Percentages } from '@constants/common';
import { Buttons } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import useUpdateContacts from '@redux/hooks/useUpdateContacts';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Linking, PermissionsAndroid, View } from 'react-native';
import Contacts from 'react-native-contacts';
import EmptyListComponent from '../components/EmptyComponent';
import PhoneUser from '../components/PhoneUser';
import { createStyles } from './style';
import { ContactListType } from './types';

const InvitePhone = () => {
  const { t } = useTranslation();
  const [contacts, setContacts] = useState<ContactListType[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const { data, loading, error, sendContactsDetails } = useUpdateContacts();
  const { theme } = useTheme();
  const [showContactPermissionAlert, setShowContactPermissionAlert] =
    useState(false);
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  useEffect(() => {
    requestContactPermission();
  }, []);

  const openAppSettings = () => {
    if (isiOS) {
      Linking.openURL(OPEN_APP_SETTINGS);
    } else {
      Linking.openSettings();
    }
  };

  const requestContactPermission = async () => {
    try {
      if (isiOS) {
        const permission = await Contacts.requestPermission();
        if (permission === 'authorized') {
          syncContact();
        } else {
          setShowContactPermissionAlert(true);
        }
      } else {
        const permission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        );
        if (permission === PermissionsAndroid.RESULTS.GRANTED) {
          syncContact();
        } else {
          setShowContactPermissionAlert(true);
        }
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
    }
  };

  const syncContact = () => {
    Contacts.getAll()
      .then(contacts => {
        const formattedContacts = contacts.map(contact => {
          const mobileNumber =
            contact.phoneNumbers.find(phone => phone.label === 'mobile')
              ?.number || '';
          return {
            uuid: contact?.recordID,
            first_name: contact?.givenName,
            last_name: contact?.familyName,
            contact_email: contact?.emailAddresses[0]?.email || '',
            contact_phone: mobileNumber.replace(/[\s()\-]/g, ''),
          };
        });
        setContacts(formattedContacts);
      })
      .catch(error => {
        sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
      });
  };

  const handleCheckBoxToggle = (contactPhone: string) => {
    setSelectedContacts(prev =>
      prev.includes(contactPhone)
        ? prev.filter(id => id !== contactPhone)
        : [...prev, contactPhone],
    );
  };

  const handleAllowAccess = () => {
    requestContactPermission();
  };

  return (
    <CommonSafeAreaView style={[globalStyles.flex1, styles.mainContainer]}>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <FlatList
          data={contacts}
          keyExtractor={(item, index) =>
            `${item.contact_phone ?? 'no-phone'}-${item.first_name ?? 'no-first'}-${index}`
          }
          renderItem={({ item }) => (
            <PhoneUser
              name={item?.first_name + ' ' + item?.last_name}
              email={item?.contact_email}
              phone={item?.contact_phone}
              checked={selectedContacts.includes(item.contact_phone)}
              onToggle={() => handleCheckBoxToggle(item.contact_phone)}
            />
          )}
          ListEmptyComponent={
            !loading &&
            contacts?.length === 0 && (
              <View>
                <EmptyListComponent
                  text={'Labels.brackets.noContactToShowYet'}
                />
                <View style={styles.enableBtnContainer}>
                  <Button
                    width={Percentages.percent48}
                    title={'Labels.exploreScreen.AllowAccess'}
                    role={ButtonRole.primary}
                    onPress={handleAllowAccess}
                    titleStyle={styles.textColor}
                  />
                </View>
              </View>
            )
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
      {!loading && contacts?.length > 0 && (
        <View style={styles.enableBtnContainer}>
          <Button
            width={Percentages.hundred}
            title={Buttons.SAVE}
            role={ButtonRole.primary}
            onPress={() => {}}
            titleStyle={styles.textColor}
          />
        </View>
      )}

      <CommonAlertModal
        content={'Labels.common.allowAccessToContacts'}
        setSheetVisible={() => setShowContactPermissionAlert(false)}
        isSheetVisible={showContactPermissionAlert}
        showBlurBackground
        buttonDirection={FlexDirection.row}
        onPressFilledButton={() => {
          setShowContactPermissionAlert(false);
          openAppSettings();
        }}
        onPressTransparentButton={() => setShowContactPermissionAlert(false)}
        filledButtonTitle={'Buttons.OPEN_SETTINGS'}
        hideTextContent={false}
        transparentButtonTitle={'Buttons.CANCEL'}
        filledButtonStyle={styles.buttonStyle}
      />
    </CommonSafeAreaView>
  );
};

export default InvitePhone;
