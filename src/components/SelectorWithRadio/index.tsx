import Text from "@components/Text";
import { Color, Dimension } from "@constants/common";
import { TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import globalStyles from "@styles/globalStyles";
import CheckYello from "@assets/images/checkYellow";
import { SelectorWithRadioProps } from "./types";

const SelectorWithRadio = ({ item, radioButtonClick, isSelected }: SelectorWithRadioProps) => {
  const selectOption = () => {
    radioButtonClick(item)
  }

  return (
    <TouchableOpacity
      onPress={selectOption}
      style={[
        styles.selectorView, {
          borderColor: isSelected ? Color.iris : Color.white,
          backgroundColor: isSelected ? Color.iris : Color.chineseBlack
        }]}>
      <Text
        content={item.label}
        style={globalStyles.header2}
      />
      {isSelected ?
        <View style={[styles.checkButton, styles.selectedRadio]}>
          <CheckYello height={Dimension.xxxSmall3} width={Dimension.xxxSmall3} />
        </View> :
        <View style={styles.checkButton} />
      }
    </TouchableOpacity>
  )
}

export default SelectorWithRadio;