import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { ButtonRole, Color } from '@constants/common';
import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { createStyles } from './styles';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { navigate, push } from '@utils/navUtils';
import { CONTACT_FRIENDS, PERSONAL_INFO } from '@constants/screens';
import Contacts from 'react-native-contacts';
import { ContactListType } from './types';
import useUpdateContacts from '@redux/hooks/useUpdateContacts';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';

const FindContacts = ({}) => {
  const { t } = useTranslation();
  const [contacts, setContacts] = useState<ContactListType[]>([]);
  const { data, loading, error, sendContactsDetails } = useUpdateContacts();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  useEffect(() => {
    requestPermission();
  }, []);

  useEffect(() => {
    if (contacts?.length > 0) {
      updateContactDetails();
    }
  }, [contacts]);

  const requestPermission = async () => {
    try {
      if (Platform.OS === 'ios') {
        const permission = await Contacts.requestPermission();
        if (permission === 'authorized') {
          syncContact();
        } else {
          console.log('Permission denied');
        }
      } else {
        const permission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        );
        if (permission === PermissionsAndroid.RESULTS.GRANTED) {
          syncContact();
        } else {
          console.log('Permission denied');
        }
      }
    } catch (error) {
      console.error('Permission request error:', error);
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
            first_name: contact?.givenName,
            last_name: contact?.familyName,
            contact_email: contact?.emailAddresses[0]?.email || '',
            contact_phone: mobileNumber.replace(/[\s()\-]/g, ''),
          };
        });
        setContacts(formattedContacts);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const openPrivecyPolicy = () => {};
  const updateContactDetails = () => {
    sendContactsDetails(contacts);
  };

  const onContinue = () => {
    if (data?.length > 0) {
      push(CONTACT_FRIENDS, {
        contactData: data,
      });
    } else {
      navigate(PERSONAL_INFO);
    }
  };

  const onClickSkip = () => {
    navigate(PERSONAL_INFO);
  };

  return (
    <SafeAreaView style={[globalStyles.flex1, styles.mainContainer]}>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => onClickSkip()}
          style={styles.skipButton}>
          <Text content={t('Labels.contacts.skip')} style={styles.skipHeader} />
        </TouchableOpacity>
        <Text
          content={t('Labels.contacts.findFriends')}
          style={styles.titleText}
        />
        <Text
          content={t('Labels.contacts.syncContactsDesc')}
          style={styles.semiTitleText}
        />
        <View style={styles.semiContainer}>
          <TextWrapper>
            <Text
              style={styles.descriptionText}
              content={t('Labels.contacts.contactsUploadedToServer')}
              links={[
                {
                  text: t('Labels.myAccount.privacyPolicy'),
                  onPress: openPrivecyPolicy,
                  style: { color: theme.colors.linkColor },
                },
              ]}
            />
          </TextWrapper>
          <Button
            onPress={() => onContinue()}
            color={theme.colors.textActive}
            title={'Buttons.CONTINUE'}
            role={ButtonRole.primary}
            style={styles.buttonContainer}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default FindContacts;
