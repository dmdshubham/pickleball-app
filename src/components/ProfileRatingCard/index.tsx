import React from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FriendListProps } from './types';
import {
  CHAT_USER_DEFAULT_PIC,
  CornerDownRightIcon,
  DeleteTrashIcon,
  LinkIcon,
  RadioAlreadySeleted,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Spacing,
} from '@constants/common';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';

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
  partnerButtonIndicator,
  acceptBtnIndicator,
  deleteBtnIndicator,
  ratingContainerStyle,
  partnerUserDetails,
  showPartnerPair,
  allowPartnerStatusChangeOption,
  buttonRole = ButtonRole.primary,
  statusButtonColor = Color.white,
  onPressPartnerButton,
  disabledPlayerProfile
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
    <>
      <TouchableOpacity
      disabled={disabledPlayerProfile}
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
          </View>
          <View style={globalStyles.flex1}>
            {userName && (
              <Text
                content={userName}
                style={[styles.userName, nameTextStyle]}
                lineHeight={Spacing.large3}
                numberOfLines={CountInt.count1}
              />
            )}
            <Text
              content={ratings ? ratings : CountInt.count0.toString()}
              style={[styles.ratingText]}
              lineHeight={Spacing.large2}
            />

            {!showPartnerPair &&
              partnerUserDetails?.partnerUserId &&
              partnerUserDetails?.partnerUserId?.length > Length.length0 && (
                <View style={styles.partnerDownRightWrapperStyle}>
                  <CornerDownRightIcon />
                  <Text
                    lineHeight={Spacing.large2}
                    fontSize={FontSizes.fontSmall4}
                    fontFamily={Fonts.workSansMedium}
                    content={partnerUserDetails?.partnerUserName}
                    color={Color.iris}
                    style={styles.partnerPlayerNameStyle}
                    numberOfLines={CountInt.count1}
                  />
                </View>
              )}
          </View>
        </View>
        {allowStatusChangeOption && (
          <Button
            onPress={() => onPressButton && onPressButton()}
            title={buttonTitle}
            role={buttonRole}
            color={statusButtonColor}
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

      {showPartnerPair &&
        partnerUserDetails?.partnerUserId &&
        partnerUserDetails?.partnerUserId?.length > Length.length0 && (
          <>
            <View style={styles.partnerWithWrapper}>
              <LinkIcon color={Color.iris} />
              <Text
                fontSize={FontSizes.fontSmall4}
                fontFamily={Fonts.workSansMedium}
                content="Labels.brackets.partnerWith"
                lineHeight={Spacing.large2}
                style={styles.partnerWithText}
              />
            </View>
            <TouchableOpacity
              disabled={disabledPlayerProfile}
              onPress={openUserProfile}
              style={[styles.container, style]}>
              <View style={styles.subContainer}>
                <View style={[styles.circle, profileImageStyle]}>
                  <Image
                    source={
                      partnerUserDetails?.partnerProfileImage
                        ? { uri: partnerUserDetails?.partnerProfileImage }
                        : CHAT_USER_DEFAULT_PIC
                    }
                    style={styles.image}
                  />
                </View>
                <View style={globalStyles.flex1}>
                  {partnerUserDetails?.partnerUserName && (
                    <Text
                      content={partnerUserDetails?.partnerUserName}
                      style={[styles.userName, nameTextStyle]}
                      lineHeight={Spacing.large3}
                      numberOfLines={CountInt.count1}
                    />
                  )}
                  <Text
                    content={
                      partnerUserDetails.partnerRatings
                        ? partnerUserDetails.partnerRatings
                        : CountInt.count0.toString()
                    }
                    style={[styles.ratingText]}
                    lineHeight={Spacing.large2}
                  />
                </View>
              </View>
              {allowPartnerStatusChangeOption && (
                <Button
                  onPress={() => onPressPartnerButton && onPressPartnerButton()}
                  title={buttonTitle}
                  role={ButtonRole.primary}
                  color={Color.white}
                  titleStyle={styles.statusButtonTitleStyle}
                  style={styles.statusButtonStyle}
                  activeOpacity={Opacity.opacity8}
                  showLoadingIndicator
                  loading={partnerButtonIndicator}
                />
              )}
            </TouchableOpacity>
          </>
        )}
    </>
  );
};

export default ProfileRatingCard;
