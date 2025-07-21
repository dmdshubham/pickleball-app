import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, FlatList } from 'react-native';
import { ButtonRole, Color } from '@constants/common';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import Button from '@components/Button';
import { styles } from './styles';
import CloseGray from '@assets/images/closeGray';
import ContactCard from '@components/ContactCard';
import { ContactTypes } from './types';
import { navigate } from '@utils/navUtils';
import { PERSONAL_INFO } from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { useRoute } from '@react-navigation/native';
import useFollowUser from '@redux/hooks/useFollowUser';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const ContactFriends = ({}) => {
  const { t } = useTranslation();
  const route = useRoute();
  const { contactData } = route.params;
  const [contacts, setContacts] = useState<ContactTypes[]>([]);
  const { data, loading, error, followUser, unFollowUser } = useFollowUser();

  useEffect(() => {
    setContacts(contactData);
  }, [contactData]);

  const renderItem = ({ item }: { item: ContactTypes }) => (
    <ContactCard item={item} onFollow={() => onFollow(item?.uuid)} />
  );

  const onFollow = (id: string) => {
    const updatedContacts = contacts.map(contact => {
      if (contact.uuid === id) {
        contact.isFollowing = !contact.isFollowing;
        if (contact.isFollowing) {
          followUser(id);
        } else {
          unFollowUser(id);
        }
      }
      return contact;
    });
    setContacts(updatedContacts);
  };

  const onContinue = () => {
    navigate(PERSONAL_INFO);
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.semiContainer}>
        <TouchableOpacity
          onPress={() => onContinue()}
          style={styles.skipButton}>
          <CloseGray />
        </TouchableOpacity>

        <Text
          content={t('Labels.contacts.playPickleball')}
          style={styles.titleText}
        />
        <Text
          content={
            t('Labels.contacts.excellent') +
            contacts?.length +
            t('Labels.contacts.alreadyMemberPickleball')
          }
          style={styles.semiTitleText}
        />

        <FlatList
          data={contacts}
          extraData={contacts}
          renderItem={renderItem}
          keyExtractor={item => item.uuid}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contactsGrid}
          columnWrapperStyle={styles.columnWrapper}
        />

        <Button
          onPress={() => onContinue()}
          color={Color.chineseBlack}
          title={'Buttons.CONTINUE'}
          role={ButtonRole.primary}
          style={styles.buttonContainer}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default ContactFriends;
