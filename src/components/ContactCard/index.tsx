import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { ContactCardProps } from './types';
import { useTranslation } from 'react-i18next';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';

const ContactCard = ({ item, onFollow }: ContactCardProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.cardContainer}>
      <Image
        source={
          item?.profile_image
            ? { uri: item?.profile_image }
            : CHAT_USER_DEFAULT_PIC
        }
        style={styles.initialsCircle}
      />
      <Text
        content={item?.first_name + ' ' + item?.last_name}
        style={styles.nameText}
      />
      <TouchableOpacity
        style={[
          styles.followButton,
          item.isFollowing && styles.followingSuggetionButton,
        ]}
        onPress={onFollow}>
        <Text
          content={
            item?.isFollowing
              ? t('Labels.contacts.following')
              : t('Labels.contacts.follow')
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
