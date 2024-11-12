import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { styles } from './styles';
import SmallCloseGray from '@assets/images/SmallCrossIcon';
import { SuggestedCardProps } from './types';

const SuggestedCard = ({ item, onFollow, onClose }: SuggestedCardProps) => {
  const getInitials = (fullName: string) => {
    const names = fullName.split(' ');
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  };

  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <SmallCloseGray />
      </TouchableOpacity>
      <View style={styles.initialsCircle}>
        <Text content={getInitials(item?.name)} style={styles.initialsText} />
      </View>
      <Text content={item?.name} style={styles.nameText} />
      <Text
        content={Labels.contacts.contactAddressBook}
        style={styles.subtitleText}
        numberOfLines={1}
      />
      <TouchableOpacity
        style={[
          styles.followButton,
          item.isFollowing && styles.followingSuggetionButton,
        ]}
        onPress={onFollow}>
        <Text
          content={
            item.isFollowing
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

export default SuggestedCard;
