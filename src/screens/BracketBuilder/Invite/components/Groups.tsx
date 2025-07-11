import RNCheckBox from '@components/Checkbox';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import Text from '@components/Text';
import { Fonts, FontSizes, Percentages } from '@constants/common';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { groupListStyles } from './style';
import { GroupListProps } from './types';

const GroupList: React.FC<GroupListProps> = ({
  groupImage,
  groupName,
  playerCount,
  checked,
  disabled = false,
  onToggle,
  isShowCheck = true,
}) => {
  return (
    <View style={groupListStyles.container}>
      <View style={groupListStyles.groupContainer}>
        <OverlappingProfileCircles images={[groupImage]} />
        <View>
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
        </View>
      </View>
      {isShowCheck && (
        <View style={{ width: Percentages.percent10 }}>
          <TouchableOpacity onPress={onToggle} disabled={disabled}>
            <RNCheckBox
              intialState={checked}
              value={checked}
              callBack={() => onToggle()}
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default GroupList;
