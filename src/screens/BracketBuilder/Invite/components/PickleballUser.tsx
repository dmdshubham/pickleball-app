/* eslint-disable complexity */
import RNCheckBox from '@components/Checkbox';
import Text from '@components/Text';
import {
  CountInt,
  Fonts,
  FontSizes,
  Opacity,
  Spacing,
} from '@constants/common';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { groupListStyles, pickleballUserStyles } from './style';
import { PickleBallUserProps } from './types';
import { VerticalDotsIcon } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';
import { showUserRatings } from '@utils/commonUtils';

const PickleballUser: React.FC<PickleBallUserProps> = ({
  profileUrl,
  name,
  phone,
  email,
  phoneLast4,
  ratingDoubles,
  ratingSingles,
  ratingSkinnySingles,
  checked,
  disabled = false,
  onToggle,
  onPress,
  isManageInvites = false,
  isShowCheck = true,
  handleThreeDotPress,
  playerCount,
  isSelectedTab = false,
  source,
  address,
  ...props
}) => {
  const ratingsText = showUserRatings(
    ratingDoubles,
    ratingSingles,
    ratingSkinnySingles,
  );
  const { theme } = useTheme();
  return (
    <View style={pickleballUserStyles.userItemContainer}>
      <TouchableOpacity
        activeOpacity={Opacity.opacity7}
        onPress={onPress}
        style={pickleballUserStyles.userInfoSection}
        disabled={disabled}>
        <View>
          <Image
            source={profileUrl || undefined}
            style={pickleballUserStyles.avatar}
          />
        </View>
        <View style={pickleballUserStyles.userInfoContainer}>
          <Text
            content={name}
            style={pickleballUserStyles.username}
            lineHeight={Spacing.large3}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
          />
          {phone || email || phoneLast4 ? (
            <Text
              content={phoneLast4 ? `*** ***${phoneLast4}` : phone || email}
              lineHeight={Spacing.large2}
              fontFamily={Fonts.workSansRegular}
              fontSize={FontSizes.fontSmall4}
            />
          ) : null}
          <View style={pickleballUserStyles.flexDirectionRow}>
            <Text
              content={`${address}`}
              lineHeight={Spacing.large2}
              fontFamily={Fonts.workSansRegular}
              fontSize={FontSizes.fontSmall4}
            />
          </View>

          {isSelectedTab ? (
            <Text
              content={`${playerCount} players`}
              fontSize={FontSizes.fontSmall4}
              fontFamily={Fonts.interRegular}
              style={groupListStyles.groupName}
            />
          ) : (
            <Text
              content={ratingsText}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              style={pickleballUserStyles.rattingText}
            />
          )}

          {source && (
            <Text
              content={
                source === 'phone'
                  ? 'Labels.brackets.PhoneContact'
                  : 'Labels.brackets.ManualInvite'
              }
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSize10}
            />
          )}
        </View>
      </TouchableOpacity>

      {isManageInvites && (
        <TouchableOpacity
          onPress={() => handleThreeDotPress && handleThreeDotPress(props.uuid)}
          style={pickleballUserStyles.moreOptions}>
          <VerticalDotsIcon pathFill={theme.colors.tabIconColor} />
        </TouchableOpacity>
      )}

      {isShowCheck && (
        <View style={pickleballUserStyles.checkboxSection}>
          <RNCheckBox
            intialState={checked}
            value={checked}
            callBack={onToggle}
          />
        </View>
      )}
    </View>
  );
};

export default PickleballUser;
