import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import Text from '@components/Text';
import SkillRatingsList from '@screens/ProfileRating/RatingsInfo/SkillRatingsList';
import { styles } from './styles';
import { Color, Fonts, FontSizes, Length } from '@constants/common';
import ToggleSwitch from '@components/ToggleSwitch';
import { KeyboardType } from '@enums/ENUM';
import { alertBox, regex } from '@utils/commonUtils';
import { useTranslation } from 'react-i18next';
import { SkillRatingProps } from './types';

const SkillRatingsFilter = ({
  ratingListStyle,
  selectedSkillRating,
  SkillLevelRangeData,
  setRatingRangeData,
  scrollEnabled = true,
  resetRating,
  isBackPress,
  skillLevel,
}: SkillRatingProps) => {
  const { t } = useTranslation();
  const [showCustomInput, setShowCustomInput] = useState(
    resetRating ? resetRating : false,
  );
  const [selectedSkillRange, setSelectedSkillRange] = useState<{
    min?: string;
    max?: string;
  } | null>();
  const [startRange, setStartRange] = useState<string>('');
  const [endRange, setEndRange] = useState<string>('');

  useEffect(() => {
    if (!showCustomInput && selectedSkillRange) {
      selectedSkillRating && selectedSkillRating(selectedSkillRange);
    } else {
      selectedSkillRating &&
        selectedSkillRating({
          min: startRange,
          max: endRange,
        });
    }
  }, [selectedSkillRange, startRange, endRange, showCustomInput]);

  useEffect(() => {
    setShowCustomInput(resetRating ?? false);
    if(skillLevel){
      setStartRange(skillLevel?.min ? skillLevel.min.toString() : "")
      setEndRange(skillLevel?.max ? skillLevel.max.toString() : "")
    }
  }, [resetRating, skillLevel])

  useEffect(() => {
    if (selectedSkillRange) {
      setShowCustomInput(false);
      setStartRange('');
      setEndRange('');
    }
  }, [selectedSkillRange]);

  const onChangeToggle = (isEnabled: boolean) => {
    setShowCustomInput(isEnabled);
  };

  const onChangeMinSkill = (val: string) => {
    const filteredVal = val.replace(regex.skillReplace, '');
    if (filteredVal === '' || regex.skillInput.test(filteredVal)) {
      setStartRange(filteredVal);
      selectedSkillRating &&
        selectedSkillRating({
          min: filteredVal,
        });
    }
  };

  const onChangeMaxSkill = (val: string) => {
    const filteredVal = val.replace(regex.skillReplace, '');
    if (filteredVal === '' || regex.skillInput.test(filteredVal)) {
      setEndRange(filteredVal);
      selectedSkillRating &&
        selectedSkillRating({
          max: filteredVal,
        });
    }
  };

  const validateRange = () => {
    if (startRange && endRange) {
      const minValue = parseFloat(startRange);
      const maxValue = parseFloat(endRange);
      if (maxValue < minValue) {
        alertBox({
          title: t('Alert.skillLevel'),
          message: t('Alert.maxLevelError'),
          onOkClick: () => {
            setEndRange('');
          },
        });
        return false;
      }
    }
    return true;
  };

  const CustomLevelToggle = () => (
    <View style={styles.levelContainer}>
      <View style={styles.toggleContainer}>
        <Text content={'Labels.gameScreen.customLevelFilter'} />
        <ToggleSwitch
          isToggled={showCustomInput}
          onChangeToggle={onChangeToggle}
        />
      </View>
      {showCustomInput && (
        <View style={styles.inputContainer}>
          <TextInput
            value={startRange}
            style={styles.textInput}
            onChangeText={onChangeMinSkill}
            cursorColor={Color.white}
            keyboardType={KeyboardType.DECIMAL_PAD}
            placeholderTextColor={Color.spanishGray}
            maxLength={Length.length3}
            onEndEditing={validateRange}
          />
          <Text content="-" fontSize={FontSizes.fontLarge6} />
          <TextInput
            value={endRange}
            onChangeText={onChangeMaxSkill}
            style={styles.textInput}
            cursorColor={Color.white}
            keyboardType={KeyboardType.DECIMAL_PAD}
            placeholderTextColor={Color.spanishGray}
            maxLength={Length.length3}
            onEndEditing={validateRange}
          />
        </View>
      )}
    </View>
  );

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
        isToggled={resetRating ? resetRating : showCustomInput ? true : false}
        selectedSkill={setSelectedSkillRange}
        style={ratingListStyle}
        SkillLevelRangeData={SkillLevelRangeData}
        setRatingRangeData={setRatingRangeData}
        scrollEnabled={scrollEnabled}
        isBackPress={isBackPress}
      />
    </View>
  );
};

export default SkillRatingsFilter;
