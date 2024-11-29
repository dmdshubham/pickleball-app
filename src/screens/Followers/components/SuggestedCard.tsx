import React from 'react';
import { TouchableOpacity, View, Image } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import SmallCloseGray from '@assets/images/SmallCrossIcon';
import { SuggestedCardProps } from './types';
import { useTranslation } from 'react-i18next';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';

const SuggestedCard = ({
  item,
  onFollow,
  onClose,
  onPressUser,
}: SuggestedCardProps) => {
  const { t } = useTranslation();

  return (
    <TouchableOpacity
      onPress={() => onPressUser()}
      style={styles.cardContainer}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <SmallCloseGray />
      </TouchableOpacity>
      <View style={styles.initialsCircle}>
        <Image
          source={
            item?.profile_image
              ? { uri: item?.profile_image }
              : CHAT_USER_DEFAULT_PIC
          }
          style={styles.initialsCircle}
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
