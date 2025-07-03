import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ToggleSwitchProps } from './types';
import { createStyles } from './styles';
import { showLayoutAnimation } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

const ToggleSwitch = ({ onChangeToggle, isToggled }: ToggleSwitchProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const toggleSwitch = () => {
    showLayoutAnimation();
    if (onChangeToggle) {
      onChangeToggle(!isToggled);
    }
  };

  return (
    <TouchableOpacity
      onPress={toggleSwitch}
      style={[styles.toggleView, isToggled && styles.toggleEnabledStyle]}>
      <View
        style={[
          styles.toggleCircle,
          isToggled && styles.toggleCircleAlignment,
          {
            backgroundColor: isToggled
              ? theme.colors.textInActive
              : theme.colors.primary,
          },
        ]}
      />
    </TouchableOpacity>
  );
};

export default ToggleSwitch;
