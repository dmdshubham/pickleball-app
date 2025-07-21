import React, { useEffect, useState } from 'react';
import {
  View,
  PermissionsAndroid,
  Platform,
  FlatList,
} from 'react-native';
import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { createStyles } from './styles';
import { useTranslation } from 'react-i18next';
import Contacts from 'react-native-contacts';
import { ContactListType } from './types';
import useUpdateContacts from '@redux/hooks/useUpdateContacts';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';
import { DefaultUserImg } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';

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

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <FlatList
          data={contacts}
          keyExtractor={(item, index) =>
            `${item.contact_phone ?? 'no-phone'}-${item.first_name ?? 'no-first'}-${index}`
          }
          renderItem={({ item }) => (
            <View style={styles.contactView}>
              <View style={[styles.imageWrapper, styles.defaultImage]}>
                <DefaultUserImg />
              </View>
              <View style={styles.marginLeftMedium3}>
                <Text
                  content={item?.first_name + ' ' + item?.last_name}
                  style={styles.nameText}
                />
                <Text
                  content={'Mobile :'}
                  additionalText={
                    item?.contact_phone ? item?.contact_phone : '-'
                  }
                  style={styles.mobileText}
                />
                <Text
                  content={'Email : '}
                  additionalText={
                    item?.contact_email ? item?.contact_email : '-'
                  }
                  style={styles.mobileText}
                />
              </View>
            </View>
          )}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default FindContacts;
