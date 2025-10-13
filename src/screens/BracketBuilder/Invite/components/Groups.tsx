import RNCheckBox from '@components/Checkbox';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Percentages } from '@constants/common';
import React from 'react';
import { Image, Pressable, TouchableOpacity, View } from 'react-native';
import { groupListStyles } from './style';
import { GroupListProps } from './types';
import { ArrowRight, CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';

const GroupList: React.FC<GroupListProps> = ({
  groupImage,
  groupName,
  playerCount,
  checked,
  disabled = false,
  onToggle,
  isShowCheck = true,
  handlePlayersClick,
}) => {
  const { theme } = useTheme();
  const GroupImage = groupImage
    ? {
        uri: groupImage,
      }
    : CHAT_USER_DEFAULT_PIC;

  return (
    <View style={groupListStyles.container}>
      <View style={groupListStyles.groupContainer}>
        <Image source={GroupImage} style={groupListStyles.groupAvatar} />
        <Pressable onPress={handlePlayersClick}>
          <Text
            content={groupName}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            style={groupListStyles.groupName}
            numberOfLines={1}
          />

          <View style={groupListStyles.groupDescriptionContainer}>
            <Text
              content={`${playerCount} players`}
              fontSize={FontSizes.fontSmall4}
              fontFamily={Fonts.interRegular}
              color={Color.purpleLogo}
              style={groupListStyles.groupName}
            />
            <ArrowRight fill={theme.colors.primary} />
          </View>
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
