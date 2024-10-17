import { useState } from "react";
import { TextInput, View, ViewStyle } from "react-native";
import Text from "@components/Text";
import { Labels } from "@constants/labels";
import SkillRatingsList from "@screens/ProfileRating/RatingsInfo/SkillRatingsList"
import { styles } from "./styles";
import { Color, Fonts, FontSizes } from "@constants/common";
import ToggleSwitch from "@components/ToggleSwitch";

const SkillRatingsFilter = ({ratingListStyle}:{ratingListStyle:ViewStyle}) => {
  const [showCustomInput, setShowCustomInput] = useState(false);

  const onChangeToggle = (isEnabled: boolean) => {
    setShowCustomInput(isEnabled)
  }

  const InputBox = () => {
    return(
      <TextInput
        placeholder="0"
        style={styles.textInput}
        cursorColor={Color.white}
        keyboardType='number-pad'
        placeholderTextColor={Color.spanishGray}
      />
    )
  }
  const CustomLevelToggle = () => (
      <View style={styles.levelContainer}>
        <View style={styles.toggleContainer}>
          <Text content={Labels.gameScreen.customLevelFilter} />
          <ToggleSwitch onChangeToggle={onChangeToggle} />
        </View>
        {
          showCustomInput && 
          <View style={styles.inputContainer}>
            <InputBox />
            <Text 
              content="-" 
              fontSize={FontSizes.fontLarge6}
            />
            <InputBox />
          </View>
        }
      </View>
    
  )
  return (
    <View style={styles.skillContainer}>
      <Text 
        content={Labels.gameScreen.filterSkillLevel}
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        color={Color.white}
      />
      <Text 
        content={Labels.gameScreen.filterSkillDesc} 
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        color={Color.white}
      />
      {CustomLevelToggle()}
      <SkillRatingsList style={ratingListStyle} />
    </View>
  )
}

export default SkillRatingsFilter;

