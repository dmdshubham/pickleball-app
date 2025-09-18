import RNCheckBox from '@components/Checkbox';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import Text from '@components/Text';
import { Fonts, FontSizes, Percentages } from '@constants/common';
import React from 'react';
import { Image, Pressable, TouchableOpacity, View } from 'react-native';
import { groupListStyles } from './style';
import { GroupListProps } from './types';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';

const GroupList: React.FC<GroupListProps> = ({
  groupImage,
  groupName,
  playerCount,
  checked,
  disabled = false,
  onToggle,
  isShowCheck = true,
}) => {
  const GroupImage = groupImage
    ? {
        uri: groupImage,
      }
    : CHAT_USER_DEFAULT_PIC;
  return (
    <View style={groupListStyles.container}>
      <View style={groupListStyles.groupContainer}>
        <Image source={GroupImage} style={groupListStyles.groupAvatar} />
        <Pressable onPress={onToggle}>
          <Text
            content={groupName}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            style={groupListStyles.groupName}
            numberOfLines={1}
          />
          <Text
            content={`${playerCount} players`}
            fontSize={FontSizes.fontSmall4}
            fontFamily={Fonts.interRegular}
            style={groupListStyles.groupName}
          />
        </Pressable>
      </View>
      {isShowCheck && (
        <View style={groupListStyles.checkBoxContainer}>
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

export default GroupList;
