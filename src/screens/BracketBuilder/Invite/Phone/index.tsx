import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import {
  Alignment,
  ButtonRole,
  CountInt,
  Durations,
  FlexDirection,
  Length,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { Buttons } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import useUpdateContacts from '@redux/hooks/useUpdateContacts';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Linking,
  PermissionsAndroid,
  View,
  TouchableOpacity,
} from 'react-native';
import Contacts from 'react-native-contacts';
import EmptyListComponent from '../components/EmptyComponent';
import PhoneUser from '../components/PhoneUser';
import { createStyles } from './style';
import { createStyles as mainStyles } from '../style';

import { ContactListType } from './types';
import InviteSearchBar from '../components/InviteSearchBar';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { regex, rh } from '@utils/commonUtils';
import { InviteManuallyParams } from '@apis/Types';
import { InviteProps } from '../types';
import { getGetInvitedList } from '../ManageInvites/hooks/getGetInvitedList';
import { ShowGlobalToast } from '@utils/toastProvider';
import { goBack, navigate } from '@utils/navUtils';
import { CountryCodeListProps } from '@types/common';
import { useAuth } from '@redux/hooks/useAuth';
import { areArraysEqual } from '@utils/commonUtils';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { GAME_DETAILS } from '@constants/screens';

const PAGE_LIMIT = CountInt.count60;
const InvitePhone: React.FC<InviteProps> = ({
  userId,
  gameId,
  gameDayId,
  tierId,
  saveInvite,
  handleContinue,
  handleSkip,
}) => {
  const { t } = useTranslation();
  const [contacts, setContacts] = useState<ContactListType[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<ContactListType[]>(
    [],
  );
  const [originalInvitedContacts, setOriginalInvitedContacts] = useState<
    ContactListType[]
  >([]);
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps | null>(null);
  const { loading } = useUpdateContacts();
  const { theme } = useTheme();
  const [showContactPermissionAlert, setShowContactPermissionAlert] =
    useState(false);
  const [isLimitedContacts, setIsLimitedContacts] = useState(false);
  const [listChecked, setListChecked] = useState(false);
  const styles = createStyles(theme);
  const outerStyle = mainStyles(theme);

  const [searchText, setSearchText] = useState<string>('');
  const [isDisabled, setIsDisabled] = useState(true);

  const {
    invitedList,
    loadInvited,
    inviteManually,
    isLoading: loadingInviteManually,
  } = getGetInvitedList();
  const { CountryCodeList, fetchCountryCodeList } = useAuth();

  useEffect(() => {
    checkAndRequestPermission();
    const params = {
      page: CountInt.count1,
      limit: PAGE_LIMIT,
      id: tierId,
      gameId: gameId,
    };
    loadInvited(params);
  }, []);

  useEffect(() => {
    fetchCountryCodeList();
  }, []);

  useEffect(() => {
    if (!CountryCodeList?.length) {
      return;
    }

    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    const country = locale.split('-')[1];
    const usaCode = CountryCodeList.find(
      c => c?.abbreviation_2_digit === country,
    );
    if (usaCode) {
      setSelectedCountry(usaCode);
    }
  }, [CountryCodeList]);

  const openAppSettings = () => {
    if (isiOS) {
      Linking.openURL(OPEN_APP_SETTINGS);
    } else {
      Linking.openSettings();
    }
  };

  const checkAndRequestPermission = async () => {
    try {
      if (isiOS) {
        try {
          await syncContact();
        } catch (error) {
          await requestContactPermission();
        }
      } else {
        await requestContactPermission();
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
    }
  };

  const requestContactPermission = async () => {
    try {
      if (isiOS) {
        const permission = await Contacts.requestPermission();
        if (permission === 'authorized') {
          syncContact();
        } else if (permission === 'limited') {
          syncContact(true);
        }
      } else {
        const permission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        );
        if (permission === PermissionsAndroid.RESULTS.GRANTED) {
          syncContact();
        } else {
          return permission;
        }
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
    }
  };

  const syncContact = async (): Promise<void> => {
    try {
      const contacts = await Contacts.getAll();
      if (contacts.length < CountInt.count10) {
        setIsLimitedContacts(true);
      } else {
        setIsLimitedContacts(false);
      }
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
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
      throw error; // Re-throw to be caught by the calling function
    }
  };

  const handleCheckBoxToggle = (item: ContactListType) => {
    const filteredEmails = selectedContacts?.map(val => val?.contact_email);
    const filteredPhones = selectedContacts?.map(val => val?.contact_phone);
    if (item?.contact_email && filteredEmails?.includes(item?.contact_email)) {
      setSelectedContacts(prev =>
        prev.filter(val => val?.contact_email !== item?.contact_email),
      );
    } else if (
      item?.contact_phone &&
      filteredPhones?.includes(item?.contact_phone)
    ) {
      setSelectedContacts(prev =>
        prev.filter(val => val?.contact_phone !== item?.contact_phone),
      );
    } else {
      setSelectedContacts(prev => [...prev, item]);
    }
  };

  const ifExistContact = (item: ContactListType) => {
    const filteredEmails = selectedContacts?.map(val => val?.contact_email);
    const filteredPhones = selectedContacts?.map(val => val?.contact_phone);
    if (item?.contact_email && filteredEmails?.includes(item?.contact_email)) {
      return true;
    } else if (
      item?.contact_phone &&
      filteredPhones?.includes(item?.contact_phone)
    ) {
      return true;
    }
    return false;
  };

  const handleAllowAccess = async () => {
    const permission = await requestContactPermission();
    if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
      setShowContactPermissionAlert(true);
    }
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

  useEffect(() => {
    if (
      invitedList?.length > Length.length0 &&
      contacts?.length > Length.length0 &&
      !listChecked
    ) {
      const phoneInvites =
        invitedList?.filter(item => item?.source === 'phone') || [];
      const originalInvited: ContactListType[] = [];

      phoneInvites?.forEach(item => {
        const newSelContact = contacts?.filter(
          contact =>
            item?.user?.email === contact?.contact_email ||
            item?.user?.phone === contact?.contact_phone,
        );
        if (newSelContact?.length > Length.length0) {
          const contact = newSelContact[Length.length0];
          originalInvited.push(contact);
          handleCheckBoxToggle(contact);
        }
      });

      setOriginalInvitedContacts(originalInvited);
      setListChecked(true);
    }
  }, [invitedList, contacts]);

  // Helper function to compare contact arrays
  const areContactsEqual = (
    contacts1: ContactListType[],
    contacts2: ContactListType[],
  ) => {
    if (contacts1.length !== contacts2.length) {
      return false;
    }

    const getContactKey = (contact: ContactListType) =>
      contact.contact_email || contact.contact_phone;

    const keys1 = contacts1.map(getContactKey).sort();
    const keys2 = contacts2.map(getContactKey).sort();

    return areArraysEqual(keys1, keys2);
  };

  useEffect(() => {
    if (areContactsEqual(originalInvitedContacts, selectedContacts)) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [originalInvitedContacts, selectedContacts]);

  useEffect(() => {
    if (selectedContacts?.length !== CountInt.count0) {
      handlePhoneSave();
    }
  }, [saveInvite]);
  const handlePhoneSave = () => {
    if (selectedContacts?.length === CountInt.count0) {
      ShowGlobalToast(
        t('Labels.newGroup.selectContactsToInvite'),
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
      return;
    }
    const mergedMap = new Map();

    selectedContacts.forEach(
      ({ uuid, first_name, last_name, contact_phone, contact_email }) => {
        const existing = mergedMap.get(uuid) || {
          uuid,
          first_name,
          last_name,
          contact_email: '',
          contact_phone: '',
        };

        if (contact_phone) {
          existing.contact_phone = contact_phone;
        }
        if (contact_email) {
          existing.contact_email = contact_email;
        }

        mergedMap.set(uuid, existing);
      },
    );

    const records = Array.from(mergedMap.values());

    const params: InviteManuallyParams[] = [];
    records?.forEach(contact => {
      params?.push({
        tier_id: Number(`${tierId}`),
        game_id: gameId,
        first_name: contact?.first_name?.trim(),
        last_name:
          contact?.last_name?.trim() === '' ? ' ' : contact?.last_name?.trim(),
        phone: contact?.contact_phone?.trim(),
        phone_country_id: Number(selectedCountry?.id),
        email: contact?.contact_email?.trim(),
        source: 'phone',
      });
    });
    inviteManually(params, () => {
      ShowGlobalToast(
        t('Labels.newGroup.inviteContactsManually'),
        ToastEnumType.success,
        Durations.High,
        ToastEnumType.modal,
      );
      setTimeout(() => goBack(), Timeout.timeout1Sec);
    });
    setSearchText('');
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading || loadingInviteManually} />
      <InviteSearchBar
        searchText={searchText}
        onChangeText={onChangeText}
        onClearSearch={() => setSearchText('')}
      />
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
              checked={ifExistContact(item)}
              onToggle={() => handleCheckBoxToggle(item)}
            />
          )}
          ListEmptyComponent={
            !loading && contacts?.length === CountInt.count0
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

      {!loading && contacts?.length > CountInt.count0 && (
        <>
          {/* TODO we would need this in future */}
          {/* {isLimitedContacts && (
            <View style={styles.limitedContactsHint}>
              <Text
                content={
                  'Labels.contacts.youMayHaveAllowedAccessToOnlyAFewContacts'
                }
                style={styles.hintText}
              />
              <Button
                width={Percentages.percent60}
                title={Labels.contacts.allowFullAccess}
                role={ButtonRole.secondary}
                onPress={handleAllowAccess}
                titleStyle={styles.hintButtonText}
                style={styles.hintButton}
              />
            </View>
          )} */}
          <View style={[styles.continueButtonWrapper]}>
            <Button
              width={Percentages.hundred}
              title={Buttons.CONTINUE}
              style={[{ height: rh(Spacing.large2) }]}
              role={ButtonRole.primary}
              onPress={handleContinue}
              titleStyle={styles.textColor}
            />
            <TouchableOpacity
              onPress={() => handleSkip()}
              style={[
                globalStyles.marginTop8,
                { alignSelf: Alignment.center },
              ]}>
              <Text
                content={'Labels.contacts.skip'}
                style={outerStyle.skipButton}
              />
            </TouchableOpacity>
          </View>
        </>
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
