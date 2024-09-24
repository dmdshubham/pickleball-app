import { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { Alignment, Color } from "@constants/common";
import { ToggleSwitchProps } from "./types";
import { BlackToggle } from "@assets/images";
import { styles } from "./styles";

const ToggleSwitch = ({onChangeToggle} : ToggleSwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  useEffect(()=>{
    onChangeToggle(isEnabled)
  }, [isEnabled])

  return (
    <TouchableOpacity 
      onPress={toggleSwitch} 
      style={[styles.toggleView,
      {backgroundColor: isEnabled ? Color.arcticLime : Color.lightGrey}]}
    >
      <View style={{alignItems: isEnabled ? Alignment.flex_end : Alignment.flex_start}}>
        <BlackToggle />
      </View>
    </TouchableOpacity>
  )
}

export default ToggleSwitch;

