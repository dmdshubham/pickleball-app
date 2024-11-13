import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { styles } from './styles';
import { ContactListItemProps } from './types';

const ContactListItem = ({ contact, onFollow }: ContactListItemProps) => {
  const getInitials = (fullName: string) => {
    const names = fullName.split(' ');
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  };

  return (
    <View style={styles.listItemContainer}>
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
              ? Labels.contacts.following
              : Labels.contacts.follow
          }
          style={[
            styles.followXXLButtonText,
            contact.isFollowing && styles.followingButtonText,
          ]}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ContactListItem;
