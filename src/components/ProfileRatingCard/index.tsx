import React from 'react';
import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FriendListProps } from './types';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {
  CHAT_USER_DEFAULT_PIC,
  DeleteTrashIcon,
  RadioAlreadySeleted,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import { Color } from '@constants/common';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';

const ProfileRatingCard = ({
  userDetails,
  showSelector = false,
  isAlreadySelected = false,
  isSelected = false,
  onSelect,
  canRemove = false,
  removePlayer,
  showRating = false, // TODO: Need to hide ratings for now.
  profileImageStyle,
  nameTextStyle,
  style,
  isContacts = false,
  onSelectContact,
}: FriendListProps) => {
  const { ratings, profileImage, userName, userId } = userDetails;
  const getSelectionIcon = () => {
    if (isAlreadySelected) {
      return <RadioAlreadySeleted />;
    } else if (isSelected) {
      return <RadioSelected />;
    } else {
      return <RadioUnseleted />;
    }
  };

  const openUserProfile = () => {
    if(userId){ // Check for dummy data
      navigate(USER_PROFILE, {
        userId: userId,
      })
    }
  }

  return (
    <TouchableOpacity
      onPress={openUserProfile}
      style={[styles.container, style]}>
      <View style={styles.subContainer}>
        <View style={[styles.circle, profileImageStyle]}>
          <Image
            source={
              profileImage ? { uri: profileImage } : CHAT_USER_DEFAULT_PIC
            }
            style={styles.image}
          />
          {showRating ? (
            <View style={styles.ratingContainer}>
              <Text
                content={ratings ? ratings : ''}
                style={styles.ratingText}
              />
            </View>
          ) : null}
        </View>
        {userName ? (
          <Text
            content={userName}
            color={isAlreadySelected ? Color.aquaMarine1 : Color.white}
            style={[styles.userName, nameTextStyle]}
            numberOfLines={1}
          />
        ) : null}
      </View>
      {showSelector ? (
        <TouchableOpacity
          disabled={isAlreadySelected}
          onPress={() => {
            if (onSelectContact && isContacts) {
              onSelectContact(userDetails);
            } else {
              onSelect && onSelect(userId);
            }
          }}>
          {getSelectionIcon()}
        </TouchableOpacity>
      ) : null}
      {canRemove ? (
        <TouchableOpacity
          onPress={() => removePlayer && removePlayer(userDetails.userId)}
          style={styles.removeContainer}>
          <DeleteTrashIcon />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
};

export default ProfileRatingCard;
