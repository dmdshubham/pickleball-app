import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ToggleSwitchProps } from './types';
import { styles } from './styles';
import { showLayoutAnimation } from '@utils/commonUtils';

const ToggleSwitch = ({
  onChangeToggle,
  isToggled,
  isSwitchEnable,
}: ToggleSwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(false);
  useEffect(() => {
    if (isSwitchEnable) {
      setIsEnabled(isSwitchEnable);
    }
  }, [isSwitchEnable]);

  const toggleSwitch = () => {
    showLayoutAnimation();
    setIsEnabled(!isEnabled);
  };

  useEffect(() => {
    if (onChangeToggle) {
      onChangeToggle(isEnabled);
    }
  }, [isEnabled]);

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
