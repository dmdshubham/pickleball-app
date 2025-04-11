import React from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FriendListProps } from './types';
import {
  CHAT_USER_DEFAULT_PIC,
  DeleteTrashIcon,
  RadioAlreadySeleted,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import {
  ButtonRole,
  Color,
  CountInt,
  Opacity,
  Spacing,
} from '@constants/common';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import Button from '@components/Button';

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
  buttonTitle,
  allowStatusChangeOption,
  onPressButton,
  showAcceptDeclineOption,
  onPressAccept,
  onPressDecline,
  buttonIndicator,
  acceptBtnIndicator,
  deleteBtnIndicator,
  ratingContainerStyle,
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
    if (userId) {
      // Check for dummy data
      navigate(USER_PROFILE, {
        userId: userId,
      });
    }
  };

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
            <View style={[styles.ratingContainer, ratingContainerStyle]}>
              <Text
                content={ratings ? ratings : CountInt.count0}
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
            lineHeight={Spacing.large3}
            numberOfLines={1}
          />
        ) : null}
      </View>
      {allowStatusChangeOption && (
        <Button
          onPress={() => onPressButton && onPressButton()}
          title={buttonTitle}
          role={ButtonRole.primary}
          color={Color.white}
          titleStyle={styles.statusButtonTitleStyle}
          style={styles.statusButtonStyle}
          activeOpacity={Opacity.opacity8}
          showLoadingIndicator
          loading={buttonIndicator}
        />
      )}
      {showAcceptDeclineOption && (
        <View style={styles.buttonRowContainer}>
          <Button
            onPress={() => onPressAccept && onPressAccept()}
            title={'Buttons.ACCEPT'}
            role={ButtonRole.primary}
            color={Color.white}
            titleStyle={styles.statusButtonTitleStyle}
            style={styles.statusButtonStyle}
            activeOpacity={Opacity.opacity8}
            showLoadingIndicator
            loading={acceptBtnIndicator}
          />
          <Button
            onPress={() => onPressDecline && onPressDecline()}
            title={'Buttons.DECLINE'}
            role={ButtonRole.transparentContainerActiveGreen}
            color={Color.white}
            titleStyle={styles.statusButtonTitleStyle}
            style={styles.declineButtonStyle}
            activeOpacity={Opacity.opacity8}
            loading={deleteBtnIndicator}
            showLoadingIndicator
          />
        </View>
      )}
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
