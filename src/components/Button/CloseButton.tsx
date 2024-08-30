import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { faTimes } from '@fortawesome/pro-regular-svg-icons';
import { Alignment, Color, IconSize, Spacing } from '../../constants/common';
import Icon from '../Icon';
import { BOTTOM_TAB } from '@constants/screens';

const CloseButton = () => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate(BOTTOM_TAB);
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handlePress}>
      <Icon iconName={faTimes} size={IconSize.large4} color={Color.cadetGrey} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: Spacing.medium1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
});

export default CloseButton;
