import { Color } from '@constants/common';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';

interface RadioButtonData {
  id: number | string;
  label: string;
  description?: string;
  isSelected?: boolean;
}

interface DynamicRadioButtonProps {
  data: RadioButtonData[];
  onSelectionChange?: (selectedItem: RadioButtonData) => void;
  style?: ViewStyle;
  isRow?: boolean;
  activeIconColor?: string;
  inactiveIconColor?: string;
  textColor?: string;
}

const DynamicRadioButton: React.FC<DynamicRadioButtonProps> = ({
  data,
  onSelectionChange,
  style,
  isRow = true,
  activeIconColor = Color.arcticLime,
  inactiveIconColor = '#888',
  textColor = Color.white,
}) => {
  const [radioData, setRadioData] = useState<RadioButtonData[]>(
    data.map(item => ({ ...item, isSelected: item.isSelected || false })),
  );

  const handleSelection = (selectedItem: RadioButtonData) => {
    const updatedData = radioData.map(item => ({
      ...item,
      isSelected: item.id === selectedItem.id,
    }));

    setRadioData(updatedData);
    onSelectionChange?.(selectedItem);
  };

  const containerStyle = isRow ? styles.rowContainer : styles.columnContainer;

  return (
    <View style={[containerStyle, style]}>
      {radioData.map(item => (
        <View key={item.id}>
          <View style={styles.rowRadioButtonContainer}>
            <View style={styles.rowLabelContainer}>
              <Text style={styles.label}>{item.label}</Text>
            </View>
            <TouchableOpacity
              onPress={() => handleSelection(item)}
              style={[
                styles.radioButton,
                {
                  borderColor: item.isSelected
                    ? activeIconColor
                    : inactiveIconColor,
                },
              ]}>
              {item.isSelected && (
                <View
                  style={[
                    styles.radioButtonInner,
                    {
                      backgroundColor: activeIconColor,
                      borderColor: activeIconColor,
                    },
                  ]}
                />
              )}
            </TouchableOpacity>
          </View>

          {item.description && (
            <Text style={styles.description}>{item.description}</Text>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  columnContainer: { flexDirection: 'column', gap: 24 },
  rowRadioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowLabelContainer: {
    marginRight: 12,
  },

  columnRadioButtonContainer: {
    flexDirection: 'row',
    // paddingVertical: 15,
  },

  // Shared Styles
  label: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  description: {
    color: '#888',
    fontSize: 14,
    marginTop: 5,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderWidth: 1,
    // marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#666',

    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 6,
    backgroundColor: Color.arcticLime,
  },
});

export default DynamicRadioButton;
