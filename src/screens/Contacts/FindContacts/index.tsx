import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { ButtonRole, Color } from '@constants/common';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { popToTop, push } from '@utils/navUtils';
import { CONTACT_FRIENDS } from '@constants/screens';
import Contacts from 'react-native-contacts';

const FindContacts = ({}) => {
  const { t } = useTranslation();
  const [contacts, setContacts] = useState<string[]>([]);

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
        const mobileNumbers = contacts
          .flatMap(contact => contact.phoneNumbers)
          .filter(phone => phone.label === 'mobile')
          .map(phone => phone.number);
        setContacts(mobileNumbers);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const openPrivecyPolicy = () => {};

  const onContinue = () => {
    push(CONTACT_FRIENDS);
  };

  return (
    <SafeAreaView style={[globalStyles.flex1, styles.mainContainer]}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => popToTop()} style={styles.skipButton}>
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
                  style: { color: Color.arcticLime },
                },
              ]}
            />
          </TextWrapper>
          <Button
            onPress={() => onContinue()}
            color={Color.chineseBlack}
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
