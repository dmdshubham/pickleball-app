import React, { useState } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { CheckMarkLime } from '@assets/images';
import { styles} from './styles';
import { Color } from '@constants/common';

interface OutlinedButtonProps {
  label: string;
}

const OutlinedButton = ({ label }: OutlinedButtonProps) => {
  const [isSelected, setIsSelected] = useState(false);

  const handlePress = () => {
    setIsSelected(!isSelected);
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isSelected ? styles.selectedButton : styles.unselectedButton,
      ]}
      onPress={handlePress}>
      <Text
        style={[
          styles.label,
          isSelected ? styles.selectedText : styles.unselectedText,
        ]}>
        {label}
      </Text>
      <View
        style={[
          styles.circle,
          isSelected ? styles.selectedCircle : styles.unselectedCircle,
        ]}>
        {isSelected && <CheckMarkLime strokColor={Color.black}/>}
      </View>
    </TouchableOpacity>
  );
};

export default OutlinedButton;
