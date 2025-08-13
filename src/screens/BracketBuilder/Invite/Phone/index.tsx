/* eslint-disable indent */
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import {
  ButtonRole,
  Color,
  Dimension,
  FlexDirection,
  Length,
  Percentages,
} from '@constants/common';
import { Buttons } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import useUpdateContacts from '@redux/hooks/useUpdateContacts';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Linking,
  PermissionsAndroid,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import Contacts from 'react-native-contacts';
import EmptyListComponent from '../components/EmptyComponent';
import PhoneUser from '../components/PhoneUser';
import { createStyles } from './style';
import { ContactListType } from './types';
import { CrossIcon, Search } from '@assets/images';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { regex } from '@utils/commonUtils';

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
  const [searchText, setSearchText] = useState<string>('');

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
        const formattedContacts = contacts.flatMap(contact => {
          const phoneObj =
            contact.phoneNumbers.find(phone => phone.label === 'mobile') ||
            contact.phoneNumbers.find(phone => phone.label === 'home');
          const phoneNumber = phoneObj?.number
            ? phoneObj.number.replace(regex.formatContact, '')
            : '';

          const email = contact?.emailAddresses[0]?.email || '';

          const first_name = `${contact?.prefix ? contact.prefix + ' ' : ''}${contact?.givenName ?? ''}`;
          const last_name = `${contact?.familyName ?? ''}${contact?.suffix ? ' ' + contact.suffix : ''}`;
          const uuid = contact?.recordID;

          const records = [];
          if (phoneNumber) {
            records.push({
              uuid,
              first_name,
              last_name,
              contact_email: '',
              contact_phone: phoneNumber,
            });
          }
          if (email) {
            records.push({
              uuid,
              first_name,
              last_name,
              contact_email: email,
              contact_phone: '',
            });
          }
          return records;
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

  const onChangeText = (text: string) => {
    const q = sanitizeText(text);
    setSearchText(q);
  };

  // Filter contacts based on searchText (name, phone, or email)
  const filteredContacts = contacts.filter(contact => {
    if (!searchText) {
      return true;
    }
    const name = `${contact.first_name} ${contact.last_name}`.toLowerCase();
    const phone = contact.contact_phone.toLowerCase();
    const email = contact.contact_email.toLowerCase();
    const q = searchText.toLowerCase();
    return name.includes(q) || phone.includes(q) || email.includes(q);
  });

  const safeFilteredContacts = Array.isArray(filteredContacts)
    ? filteredContacts
    : [];
  const sortedContacts = safeFilteredContacts.sort((a, b) =>
    (a.last_name || '')
      .toLowerCase()
      .localeCompare((b.last_name || '').toLowerCase()),
  );

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.searchContainer}>
        <View style={styles.inputContainer}>
          <TextInput
            allowFontScaling={false}
            onChangeText={onChangeText}
            value={searchText}
            placeholder={`${t('Placeholders.SEARCH')}`}
            placeholderTextColor={Color.aquaMarine1}
            style={styles.searchInput}
            autoFocus={false}
          />
        </View>
        {searchText?.length > Length.length0 ? (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
          </TouchableOpacity>
        ) : (
          <Search />
        )}
      </View>
      <View style={styles.container}>
        <FlatList
          data={sortedContacts}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) =>
            `${item.contact_phone ?? 'no-phone'}-${item.first_name ?? 'no-first'}-${index}`
          }
          renderItem={({ item }) => (
            <PhoneUser
              name={item?.first_name + ' ' + item?.last_name}
              email={item?.contact_email}
              phone={item?.contact_phone}
              checked={selectedContacts.includes(
                item.contact_phone || item?.contact_email,
              )}
              onToggle={() =>
                handleCheckBoxToggle(item.contact_phone || item?.contact_email)
              }
            />
          )}
          ListEmptyComponent={
            !loading && contacts?.length === 0
              ? () => (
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
              : !loading && safeFilteredContacts.length === 0
                ? () => (
                    <EmptyListComponent
                      text={'No contacts found for your search.'}
                    />
                  )
                : null
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
      {!loading && contacts?.length > 0 && (
        <View style={styles.continueButtonWrapper}>
          <Button
            width={Percentages.hundred}
            title={Buttons.SAVE}
            style={styles.continueButton}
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
