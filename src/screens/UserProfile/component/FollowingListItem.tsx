import React from 'react';
import { TouchableOpacity, Image } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { FollowingListItemProps } from './types';
import { useTranslation } from 'react-i18next';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const FollowingListItem = ({
  contact,
  onFollow,
  onPressUser,
}: FollowingListItemProps) => {
  const { t } = useTranslation();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  return (
    <TouchableOpacity
      onPress={() => onPressUser()}
      style={styles.listItemContainer}>
      <Image
        source={
          contact?.profile_image
            ? { uri: contact?.profile_image }
            : CHAT_USER_DEFAULT_PIC
        }
        style={styles.initialsCircle}
      />
      <Text
        content={contact.first_name + ' ' + contact.last_name}
        style={styles.listItemName}
      />
      {userData?.uuid != contact.uuid && (
        <TouchableOpacity
          style={[
            styles.followButton,
            contact.is_followed && styles.followingSuggetionButton,
          ]}
          onPress={onFollow}>
          <Text
            content={
              contact.is_followed
                ? t('Labels.contacts.following')
                : t('Labels.contacts.follow')
            }
            style={[
              styles.followButtonText,
              contact.is_followed && styles.followingSuggestionButtonText,
            ]}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default FollowingListItem;
