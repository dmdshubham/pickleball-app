import React, { useEffect, useState } from 'react';
import {
  View,
  SafeAreaView,
  PermissionsAndroid,
  Platform,
  FlatList,
} from 'react-native';
import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { createStyles } from './style';
import { useTranslation } from 'react-i18next';
import Contacts from 'react-native-contacts';
import { ContactListType } from './types';
import useUpdateContacts from '@redux/hooks/useUpdateContacts';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';
import PhoneUser from '../components/PhoneUser';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { Buttons } from '@constants/labels';

const InvitePhone = () => {
  const { t } = useTranslation();
  const [contacts, setContacts] = useState<ContactListType[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const { data, loading, error, sendContactsDetails } = useUpdateContacts();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  useEffect(() => {
    requestPermission();
  }, []);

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
            uuid: contact?.recordID,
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

  const handleCheckBoxToggle = (contactPhone: string) => {
    setSelectedContacts(prev =>
      prev.includes(contactPhone)
        ? prev.filter(id => id !== contactPhone)
        : [...prev, contactPhone],
    );
  };

  return (
    <SafeAreaView style={[globalStyles.flex1, styles.mainContainer]}>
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
        />
      </View>
      <View style={styles.enableBtnContainer}>
        <Button
          width={Percentages.hundred}
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          onPress={() => {}}
          titleStyle={{ color: Color.white }}
        />
      </View>
    </SafeAreaView>
  );
};

export default InvitePhone;
