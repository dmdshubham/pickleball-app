import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { GroupSelectorProps } from './types';
import { RadioSelected, RadioUnseleted } from '@assets/images';
import { Fonts, FontSizes } from '@constants/common';
import { styles } from './styles';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';

const GroupSelector = ({
  groupName,
  groupProfileImages,
  onSelect,
}: GroupSelectorProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const getSelectionIcon = () => {
    if (isSelected) {
      return <RadioSelected />;
    }
    return <RadioUnseleted />;
  };

  const onSelectPress = () => {
    setIsSelected(prev => !prev);
    onSelect && onSelect();
  };

  return (
    <TouchableOpacity onPress={onSelectPress} style={styles.container}>
      <View style={styles.groupContainer}>
        <OverlappingProfileCircles images={groupProfileImages} />
        <Text
          content={groupName}
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.workSansMedium}
          style={styles.groupName}
        />
      </View>

      {/* {getSelectionIcon()} */}
    </TouchableOpacity>
  );
};

export default GroupSelector;
