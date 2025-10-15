import RNCheckBox from '@components/Checkbox';
import Text from '@components/Text';
import { CountInt, Fonts, FontSizes, Opacity } from '@constants/common';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { groupListStyles, pickleballUserStyles } from './style';
import { PickleBallUserProps } from './types';
import { VerticalDotsIcon } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';
import { fixUserDuprRating } from '@utils/commonUtils';

const PickleballUser: React.FC<PickleBallUserProps> = ({
  profileUrl,
  name,
  phone,
  email,
  city,
  state,
  country,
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
  ...props
}) => {
  const ratingsText = `D: ${ratingDoubles ? fixUserDuprRating(Number(ratingDoubles)?.toFixed(1)) : '-'}  S: ${ratingSingles ? fixUserDuprRating(Number(ratingSingles).toFixed(1)) : '-'}  SS: ${ratingSkinnySingles ? fixUserDuprRating(Number(ratingSkinnySingles).toFixed(1)) : '-'}`;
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
            numberOfLines={CountInt.count1}
          />
          {phone || email || phoneLast4 ? (
            <Text
              content={phoneLast4 ? `*** ***${phoneLast4}` : phone || email}
              fontSize={FontSizes.fontSmall4}
              fontFamily={Fonts.interRegular}
            />
          ) : null}
          <View style={pickleballUserStyles.flexDirectionRow}>
            {city && (
              <Text
                content={`${city}, `}
                fontSize={FontSizes.fontSmall4}
                style={pickleballUserStyles.cityDetail}
              />
            )}
            {state && (
              <Text
                content={`${state}, `}
                fontSize={FontSizes.fontSmall4}
                style={pickleballUserStyles.cityDetail}
              />
            )}
            {country && (
              <Text
                content={country}
                fontSize={FontSizes.fontSmall4}
                style={pickleballUserStyles.cityDetail}
              />
            )}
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
