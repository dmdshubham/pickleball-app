import Text from '@components/Text';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  FontSizes,
  FontWeight,
  Height,
  Spacing,
  Width,
} from '@constants/common';
import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';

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
  inactiveIconColor = Color.lightGrey,
  selected = {},
  textColor = Color.white,
}) => {
  const [radioData, setRadioData] = useState<RadioButtonData[]>(
    data.map(item => ({ ...item, isSelected: item.isSelected || false })),
  );

  useEffect(() => {
    if (selected?.type) {
      const updatedData = radioData?.map(item => ({
        ...item,
        isSelected: item.id === selected.type ? true : false,
      }));
      setRadioData(updatedData);
    }
  }, [selected]);

  useEffect(() => {
    if (selected.isClub !== undefined) {
      const updatedData = radioData?.map(item => ({
        ...item,
        isSelected: item?.isClub === selected?.isClub,
      }));
      setRadioData(updatedData);
    }
  }, [selected?.isClub]);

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
      {radioData?.map(item => (
        <View key={item.id}>
          <View style={styles.rowRadioButtonContainer}>
            <View style={styles.rowLabelContainer}>
              <Text style={styles.label} content={item.label} />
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
            <Text style={styles.description} content={item.description}></Text>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    gap: Spacing.medium4,
  },
  columnContainer: { flexDirection: FlexDirection.column, gap: Spacing.large3 },
  rowRadioButtonContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  rowLabelContainer: {
    marginRight: Spacing.medium2,
  },

  columnRadioButtonContainer: {
    flexDirection: FlexDirection.row,
  },

  // Shared Styles
  label: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.medium,
  },
  description: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    marginTop: Spacing.small3,
  },
  radioButton: {
    width: Width.width24,
    height: Height.height24,
    borderRadius: BorderRadius.extraLarge,
    borderWidth: BorderWidth.small1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  radioButtonOuter: {
    width: Width.width24,
    height: Height.height24,
    borderRadius: 12,
    borderWidth: BorderWidth.borderWidth2,
    borderColor: '#666',
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  radioButtonInner: {
    width: Width.width10,
    height: Height.height10,
    borderRadius: BorderRadius.small3,
    backgroundColor: Color.arcticLime,
  },
});

export default DynamicRadioButton;
