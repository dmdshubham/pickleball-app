import { StyleSheet, View } from "react-native";
import Button from ".";
import { BorderRadius, ButtonRole, Color, Position, Spacing } from "@constants/common";
import { ToggleButtons } from "@enums/ENUM";

interface ToggleButtonProps {
    isListView: boolean
    toggleView: () => void
}

const ToggleButton = ({isListView, toggleView}: ToggleButtonProps) => (
    <View style={styles.toggleButton}>
        <Button
          title={isListView ? ToggleButtons.VIEW_MAP : ToggleButtons.VIEW_LIST}
          onPress={toggleView}
          color={Color.white}
          role={ButtonRole.primary}
        />
      </View>
)

const styles = StyleSheet.create({
    toggleButton: {
        position: Position.absolute,
        right: Spacing.large2,
        bottom: 120,
        borderRadius: BorderRadius.large2,
        width: 130,
      }
})

export default ToggleButton