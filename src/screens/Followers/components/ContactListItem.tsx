import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { styles } from './styles';
import { ContactListItemProps } from './types';
import { useTranslation } from 'react-i18next';

const ContactListItem = ({
  contact,
  onFollow,
  onPressUser,
}: ContactListItemProps) => {
  const { t } = useTranslation();
  const getInitials = (fullName: string) => {
    const names = fullName.split(' ');
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  };

  return (
    <TouchableOpacity
      onPress={() => onPressUser()}
      style={styles.listItemContainer}>
      <View style={styles.initialsCircle}>
        <Text content={getInitials(contact.name)} style={styles.initialsText} />
      </View>
      <Text content={contact.name} style={styles.listItemName} />
      <TouchableOpacity
        style={[
          styles.followXXLButton,
          contact.isFollowing && styles.followingButton,
        ]}
        onPress={onFollow}>
        <Text
          content={
            contact.isFollowing
              ? t('Labels.contacts.following')
              : t('Labels.contacts.follow')
          }
          style={[
            styles.followXXLButtonText,
            contact.isFollowing && styles.followingButtonText,
          ]}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default ContactListItem;
