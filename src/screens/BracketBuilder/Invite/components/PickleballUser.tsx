import RNCheckBox from '@components/Checkbox';
import Text from '@components/Text';
import { Fonts, FontSizes, Opacity } from '@constants/common';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { pickleballUserStyles } from './style';
import { PickleBallUserProps } from './types';

const PickleballUser: React.FC<PickleBallUserProps> = ({
  profileUrl,
  name,
  phone,
  city,
  ratingDoubles,
  ratingSingles,
  ratingSkinnySingles,
  checked,
  disabled = false,
  onToggle,
  onPress,
}) => {
  const ratingsText = `D: ${ratingDoubles || '-'}  S: ${ratingSingles || '-'}  SS: ${ratingSkinnySingles || '-'}`;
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
          <Text content={name} style={pickleballUserStyles.username} />
          {phone && <Text content={phone} fontSize={FontSizes.fontSmall4} />}
          {city && (
            <Text
              content={city}
              fontSize={FontSizes.fontSmall4}
              style={pickleballUserStyles.cityDetail}
            />
          )}
          <Text
            content={ratingsText}
            fontFamily={Fonts.workSansRegular}
            fontSize={FontSizes.fontSmall4}
            style={pickleballUserStyles.rattingText}
          />
        </View>
      </TouchableOpacity>
      <View style={pickleballUserStyles.checkboxSection}>
        <RNCheckBox intialState={checked} value={checked} callBack={onToggle} />
      </View>
    </View>
  );
};

export default PickleballUser;
