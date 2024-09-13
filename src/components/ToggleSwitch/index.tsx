import { useEffect, useState } from "react";
import { Switch } from "react-native";
import { Color } from "@constants/common";
import { ToggleSwitchProps } from "./types";

const ToggleSwitch = ({onChangeToggle} : ToggleSwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  useEffect(()=>{
    onChangeToggle(isEnabled)
  }, [isEnabled])

  return (
    <Switch
        trackColor={{false: Color.lightGrey, true: Color.arcticLime}}
        thumbColor={Color.chineseBlack}
        ios_backgroundColor={Color.arcticLime}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
  )
}

export default ToggleSwitch;

