import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import SmallCloseGray from '@assets/images/SmallCrossIcon';
import { SuggestedCardProps } from './types';
import { useTranslation } from 'react-i18next';

const SuggestedCard = ({
  item,
  onFollow,
  onClose,
  onPressUser,
}: SuggestedCardProps) => {
  const { t } = useTranslation();
  const getInitials = (fullName: string) => {
    const names = fullName.split(' ');
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  };

  return (
    <TouchableOpacity
      onPress={() => onPressUser()}
      style={styles.cardContainer}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <SmallCloseGray />
      </TouchableOpacity>
      <View style={styles.initialsCircle}>
        <Text
          content={getInitials(item?.first_name + ' ' + item?.last_name)}
          style={styles.initialsText}
        />
      </View>
      <Text
        content={item?.first_name + ' ' + item?.last_name}
        style={styles.nameText}
      />
      <Text
        content={t('Labels.contacts.contactAddressBook')}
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
              ? t('Labels.contacts.following')
              : t('Labels.contacts.follow')
          }
          style={[
            styles.followButtonText,
            item.isFollowing && styles.followingSuggestionButtonText,
          ]}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default SuggestedCard;
