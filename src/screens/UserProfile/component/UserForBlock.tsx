import React from 'react';
import { TouchableOpacity, Image } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
// import { UserForBlockProps } from './types';
import { useTranslation } from 'react-i18next';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { BlockedItemProps } from './types';

const UserForBlock = ({ contact, onBlock, onPressUser }: BlockedItemProps) => {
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
        <TouchableOpacity style={[styles.followButton]} onPress={onBlock}>
          <Text
            content={t('Labels.contacts.block')}
            style={[styles.followButtonText]}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default UserForBlock;
