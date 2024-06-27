import React from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, TouchableOpacity } from 'react-native';
import { Alignment, Color, Dimension, FlexDirection, FontSizes, FontWeight, Fonts, IconSize, Position, Spacing } from '../../constants/common';
import Icon from '../Icon';

interface InputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onEndEditing?: () => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default';
  label?: string;
  error?: string;
  iconName?: string;
  handleOnPress?: () =>void;
}

const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  onEndEditing,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  label,
  error,
  iconName,
  handleOnPress,
  ...props
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.subContainer}>
        <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          onEndEditing={onEndEditing}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={Color.dimGray}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          {...props}
        />
          <TouchableOpacity onPress={handleOnPress} style={styles.iconContainer}>
            {iconName && <Icon iconName ={iconName} color={Color.arcticLime} size={IconSize.medium4}/>}
          </TouchableOpacity>
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.large3,
  },
  subContainer: {
    position: Position.relative,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    height: Dimension.xSmall3,
  },
  label: {
    marginBottom: Spacing.small3,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSans,
    fontWeight: FontWeight.medium
  },
  input: {
    flex: Spacing.xSmall1,
    borderBottomWidth: Dimension.xxxxSmall2,
    borderBottomColor: Color.dimGray,
    paddingBottom: Spacing.small4,
    color: Color.white,
    alignItems: Alignment.center,
    fontFamily: Fonts.workSans
  },
  errorText: {
    color: Color.lightSalmonPink,
    marginTop: Spacing.small3,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfPro,
    fontWeight: FontWeight.normal
  },
  iconContainer: {
    position: Position.absolute,
    paddingHorizontal: Spacing.medium1,
    right: Spacing.xSmall1,
  },
});

export default Input;
