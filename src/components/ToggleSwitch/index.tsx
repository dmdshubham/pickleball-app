import { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Alignment, Color } from '@constants/common';
import { ToggleSwitchProps } from './types';
import { BlackToggle } from '@assets/images';
import { styles } from './styles';

const ToggleSwitch = ({ onChangeToggle, isToggled }: ToggleSwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(isToggled);

  useEffect(() => {
    setIsEnabled(isToggled);
  }, [isToggled]);

  const toggleSwitch = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);
    onChangeToggle(newValue);
  };

  return (
    <TouchableOpacity
      onPress={toggleSwitch}
      style={[
        styles.toggleView,
        { backgroundColor: isEnabled ? Color.arcticLime : Color.lightGrey },
      ]}>
      <View
        style={{
          alignItems: isEnabled ? Alignment.flex_end : Alignment.flex_start,
        }}>
        <BlackToggle />
      </View>
    </TouchableOpacity>
  );
};

export default ToggleSwitch;
