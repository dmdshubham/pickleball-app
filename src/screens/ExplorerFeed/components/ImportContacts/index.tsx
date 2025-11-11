/* eslint-disable complexity */
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import {
  ButtonRole,
  CountInt,
  Durations,
  FlexDirection,
  Fonts,
  FontSizes,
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
import { FlatList, Linking, PermissionsAndroid, View } from 'react-native';
import Contacts from 'react-native-contacts';

import PhoneUser from '@screens/BracketBuilder/Invite/components/PhoneUser';
import { createStyles } from './style';

import { InviteManuallyParams } from '@apis/Types';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import InviteSearchBar from '@screens/BracketBuilder/Invite/components/InviteSearchBar';
import { getGetInvitedList } from '@screens/BracketBuilder/Invite/ManageInvites/hooks/getGetInvitedList';
import { regex, rh } from '@utils/commonUtils';
import { ContactListType } from './types';

import Header from '@components/Header';
import Text from '@components/Text';
import { useAuth } from '@redux/hooks/useAuth';
import EmptyListComponent from '@screens/BracketBuilder/Invite/components/EmptyComponent';
import { InviteProps } from '@screens/BracketBuilder/Invite/types';
import { CountryCodeListProps } from '@types/common';
import { areArraysEqual } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import { useRoute } from '@react-navigation/native';
import * as screens from '@constants/screens';
import { ShowGlobalToast } from '@utils/toastProvider';
import useManualInvite from '@screens/UserProfile/hooks/useManualInvite';
import AlertModal from '@screens/UserProfile/component/AlertModal';

const ImportContacts: React.FC<InviteProps> = () => {
  const route = useRoute();
  const { routeFrom } = route?.params;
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
  const styles = createStyles(theme);

  const [searchText, setSearchText] = useState<string>('');
  const [isDisabled, setIsDisabled] = useState(true);
  const [isInviteManually, setIsInviteManually] = useState(false);
  const {
    handleManualInvite,
    manualInviteData,
    manualInviteLoading,
    clearManualInviteStateData,
  } = useManualInvite();

  const { CountryCodeList, fetchCountryCodeList } = useAuth();

  useEffect(() => {
    checkAndRequestPermission();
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

  const handlePhoneSave = () => {
    if (selectedContacts?.length === CountInt.count0) {
      ShowGlobalToast(
        t('Labels.newGroup.selectContactsToInvite'),
        ToastEnumType.info,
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
        first_name: contact?.first_name?.trim(),
        last_name:
          contact?.last_name?.trim() === '' ? ' ' : contact?.last_name?.trim(),
        phone: contact?.contact_phone?.trim(),
        phone_country_id: selectedCountry?.id,
        email: contact?.contact_email?.trim(),
        source: '2',
      });
    });
    handleManualInvite(params);
    setSearchText('');
  };

  useEffect(() => {
    if (manualInviteData?.success) {
      setIsInviteManually(true);
    }

    clearManualInviteStateData();
  }, [manualInviteData]);

  const handleBack = () => {
    if (routeFrom) {
      if (routeFrom === screens.FRIENDS) {
        navigate(screens.FRIENDS);
      } else {
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: routeFrom,
          });
        }, Timeout.timeout0);
      }
    } else {
      goBack();
    }
  };

  return (
    <CommonSafeAreaView>
      <Header goBack={() => handleBack()} title={t('Buttons.BACK')} />
      <ActivityIndicatorComponent visible={loading || manualInviteLoading} />
      <View style={styles.containerTitle}>
        <Text
          content="Labels.exploreScreen.importContacts"
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium2}
          lineHeight={CountInt.count24}
        />
      </View>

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
              title={Buttons.SEND_FRIEND_REQUEST}
              style={[{ height: rh(Spacing.large2) }]}
              role={ButtonRole.primary}
              onPress={() => handlePhoneSave()}
              titleStyle={styles.textColor}
            />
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
      <AlertModal
        isSheetVisible={isInviteManually}
        setSheetVisible={() => {
          setIsInviteManually(false);
          handleBack();
        }}
        title={'Labels.exploreScreen.inviteSent'}
        alertFor={'Buttons.CLOSE'}
        btnTitle={'Buttons.CLOSE'}
        titleStyle={styles.btnTitleStyle}
        btnStyle={styles.btnContainer}
        onPressBtn={() => {
          setIsInviteManually(false);
          handleBack();
        }}
        isPrimaryBtn={!isInviteManually}
        blockUser={() => {}}
        isCancel={!isInviteManually}
      />
    </CommonSafeAreaView>
  );
};

export default ImportContacts;
