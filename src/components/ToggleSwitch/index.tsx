import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ToggleSwitchProps } from './types';
import { styles } from './styles';
import { showLayoutAnimation } from '@utils/commonUtils';

const ToggleSwitch = ({ onChangeToggle, isToggled }: ToggleSwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(isToggled || false);

  const toggleSwitch = () => {
    showLayoutAnimation();
    setIsEnabled((prev) => {
      const newState = !prev;
    if (onChangeToggle) {
      onChangeToggle(newState);
    }
      return newState;
    });
  };

  useEffect(() => {
    if (isToggled) {
      setIsEnabled(isToggled);
    }
  }, [isToggled]);

  return (
    <TouchableOpacity
      onPress={toggleSwitch}
      style={[styles.toggleView, isEnabled && styles.toggleEnabledStyle]}>
      <View
        style={[styles.toggleCircle, isEnabled && styles.toggleCircleAlignment]}
      />
    </TouchableOpacity>
  );
};

export default ToggleSwitch;
