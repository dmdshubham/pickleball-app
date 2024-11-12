import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import { ContactCardProps } from './types';

const ContactCard = ({ item, onFollow }: ContactCardProps) => {
  const getInitials = (fullName: string) => {
    const names = fullName.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return names[0][0].toUpperCase();
  };

  return (
    <View style={styles.cardContainer}>
      <View style={styles.initialsCircle}>
        <Text content={getInitials(item?.name)} style={styles.initialsText} />
      </View>
      <Text content={item?.name} style={styles.nameText} />
      <TouchableOpacity
        style={[
          styles.followButton,
          item.isFollowing && styles.followingSuggetionButton,
        ]}
        onPress={onFollow}>
        <Text
          content={
            item?.isFollowing
              ? Labels.contacts.following
              : Labels.contacts.follow
          }
          style={[
            styles.followButtonText,
            item.isFollowing && styles.followingSuggestionButtonText,
          ]}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ContactCard;
