import { View } from "react-native";
import Button from "../index";
import {ButtonRole, Color } from "@constants/common";
import { ToggleButtons } from "@enums/ENUM";
import { styles } from './styles'

interface ToggleButtonProps {
    isListView: boolean
    toggleView: () => void
}

const ToggleButton = ({isListView, toggleView}: ToggleButtonProps) => {
  return (
      <View style={styles.toggleButton}>
          <Button
            title={isListView ? ToggleButtons.VIEW_MAP : ToggleButtons.VIEW_LIST}
            onPress={toggleView}
            color={Color.white}
            role={ButtonRole.primary}
          />
        </View>
  )
}

export default ToggleButton