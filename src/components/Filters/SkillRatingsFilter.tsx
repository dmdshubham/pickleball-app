import { useEffect, useState } from "react";
import { TextInput, TextInputProps, View, ViewStyle } from "react-native";
import Text from "@components/Text";
import SkillRatingsList from "@screens/ProfileRating/RatingsInfo/SkillRatingsList";
import { styles } from "./styles";
import { Color, Fonts, FontSizes } from "@constants/common";
import ToggleSwitch from "@components/ToggleSwitch";
import { KeyboardType } from '@enums/ENUM';

const SkillRatingsFilter = ({
  ratingListStyle,
  selectedSkillRating,
}: {
  ratingListStyle: ViewStyle;
  selectedSkillRating?: (val: { min?: string; max?: string }) => void;
}) => {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [selectedSkillRange, setSelectedSkillRange] = useState<{
    min?: string;
    max?: string;
  }>();
  const [startRange, setStartRange] = useState<string>('');
  const [endRange, setEndRange] = useState<string>('');

  useEffect(() => {
    if(selectedSkillRating){
      if (!showCustomInput && selectedSkillRange) {
        selectedSkillRating(selectedSkillRange);
      } else {
        selectedSkillRating({
          min: startRange,
          max: endRange,
        });
      }
    }
   
  }, [selectedSkillRange, startRange, endRange]);

  const onChangeToggle = (isEnabled: boolean) => {
    setShowCustomInput(isEnabled);
  };

  const InputBox = ({ ...props }: TextInputProps) => {
    return (
      <TextInput
        style={styles.textInput}
        cursorColor={Color.white}
        keyboardType={KeyboardType.NUMBER_PAD}
        placeholderTextColor={Color.spanishGray}
        {...props}
      />
    );
  };
  const CustomLevelToggle = () => (
    <View style={styles.levelContainer}>
      <View style={styles.toggleContainer}>
        <Text content={'Labels.gameScreen.customLevelFilter'} />
        <ToggleSwitch onChangeToggle={onChangeToggle} />
      </View>
      {showCustomInput && (
        <View style={styles.inputContainer}>
          <InputBox
            value={startRange}
            onChangeText={val => {
              setStartRange(val);
              selectedSkillRating({
                min: val,
              });
            }}
          />
          <Text content="-" fontSize={FontSizes.fontLarge6} />
          <InputBox
            value={endRange}
            onChangeText={val => {
              setEndRange(val);
              selectedSkillRating({
                max: val,
              });
            }}
          />
        </View>
      )}
    </View>
  )
  return (
    <View style={styles.skillContainer}>
      <Text
        content={'Labels.gameScreen.filterSkillLevel'}
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        color={Color.white}
      />
      <Text
        content={'Labels.gameScreen.filterSkillDesc'}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        color={Color.white}
      />
      {CustomLevelToggle()}
      <SkillRatingsList
        selectedSkill={setSelectedSkillRange}
        style={ratingListStyle}
      />
    </View>
  );
};

export default SkillRatingsFilter;
