import React, { useState } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { CheckMarkLime } from '@assets/images';
import { styles } from './styles';
import { Color } from '@constants/common';

interface OutlinedButtonProps {
  item: any;
  title: string;
  onSelectionChange: (id: string, isSelected: boolean) => void;
}

const OutlinedButton = ({ item, title, onSelectionChange }: OutlinedButtonProps) => {
  const [isSelected, setIsSelected] = useState(false);

  const handlePress = () => {
    const newSelectionState = !isSelected;
    setIsSelected(newSelectionState);
    onSelectionChange(item.id, newSelectionState);
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isSelected ? styles.selectedButton : styles.unselectedButton,
      ]}
      onPress={handlePress}
    >
      <Text
        style={[
          styles.label,
          isSelected ? styles.selectedText : styles.unselectedText,
        ]}
      >
        {title.length === 0 ? item.court_type : item?.name}
      </Text>
      <View
        style={[
          styles.circle,
          isSelected ? styles.selectedCircle : styles.unselectedCircle,
        ]}
      >
        {isSelected && <CheckMarkLime strokColor={Color.arcticLime} />}
      </View>
    </TouchableOpacity>
  );
};

export default OutlinedButton;
