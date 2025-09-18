import Text from '@components/Text';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Spacing,
  Width,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface RadioButtonData {
  id: number | string;
  label: string;
  description?: string;
  isSelected?: boolean;
  isClub?: boolean;
}

interface DynamicRadioButtonProps {
  data: RadioButtonData[];
  onSelectionChange?: (selectedItem: RadioButtonData) => void;
  style?: ViewStyle;
  isRow?: boolean;
  activeIconColor?: string;
  inactiveIconColor?: string;
  textColor?: string;
  reverse?: boolean;
  textStyle?: TextStyle;
  selected?: { type?: number | string; isClub?: boolean };
  disabled?: boolean;
}

const DynamicRadioButton: React.FC<DynamicRadioButtonProps> = ({
  data,
  onSelectionChange,
  style,
  isRow = true,
  activeIconColor = Color.iris,
  inactiveIconColor = Color.lightGrey,
  selected = {},
  reverse = false,
  textStyle = {},
  fromEditProfile = false,
}) => {
  const [isRadioDataUpdated, setIsRadioDataUpdated] = useState(false);
  const [radioData, setRadioData] = useState<RadioButtonData[]>(
    data?.map(item => ({ ...item, isSelected: item.isSelected || false })),
  );

  useEffect(() => {
    if (data?.length) {
      const initial = data.map(item => ({
        ...item,
        isSelected: item.id === selected.type ? true : false,
      }));
      setRadioData(initial);
    }
  }, [data]);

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
    setIsRadioDataUpdated(!isRadioDataUpdated);
  };

  useEffect(() => {
    if (selected?.type !== undefined) {
      const updatedData = radioData?.map(item => ({
        ...item,
        isSelected: item.id === selected?.type,
      }));
      setRadioData(updatedData);
    }
  }, [selected?.type, isRadioDataUpdated]);

  const containerStyle = isRow ? styles.rowContainer : styles.columnContainer;

  return (
    <View style={[containerStyle, style]}>
      {radioData?.map(item => (
        <View key={item.id}>
          <TouchableOpacity
            onPress={() => handleSelection(item)}
            style={styles.rowRadioButtonContainer}>
            {!reverse && !fromEditProfile ? (
              <View style={styles.rowLabelContainer}>
                <Text style={[styles.label, textStyle]} content={item.label} />
              </View>
            ) : null}
            <TouchableOpacity
              onPress={() => handleSelection(item)}
              style={[
                styles.radioButton,
                {
                  borderColor: item.isSelected
                    ? activeIconColor
                    : inactiveIconColor,
                    
                }, fromEditProfile ? {height:20,width:20}: null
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
            {!reverse && fromEditProfile ? (
              <View style={[styles.rowLabelContainer, { marginLeft: 8 }]}>
                <Text style={[styles.label, textStyle]} content={item.label} />
              </View>
            ) : null}
            {reverse ? (
              <View style={styles.rowLabelContainerReverse}>
                <Text style={[styles.label, textStyle]} content={item.label} />
              </View>
            ) : null}
          </TouchableOpacity>

          {item.description && (
            <Text style={styles.description} content={item.description} />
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

  rowLabelContainerReverse: {
    marginLeft: Spacing.medium2,
  },

  columnRadioButtonContainer: {
    flexDirection: FlexDirection.row,
  },

  // Shared Styles
  label: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.mediumBlack
  },
  description: {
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
