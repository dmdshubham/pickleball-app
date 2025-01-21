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
  selectionMode = "multiple", // Added selectionMode prop, default to multiple
}: SkillRatingProps) => {
  const { t } = useTranslation();
  const [showCustomInput, setShowCustomInput] = useState(resetRating || false);
  const [selectedSkillRanges, setSelectedSkillRanges] = useState<{ min: string; max: string }[]>([]);
  const [startRange, setStartRange] = useState<string>('');
  const [endRange, setEndRange] = useState<string>('');

  useEffect(() => {
    if (selectedSkillRanges.length > 0) {
      const minValues = selectedSkillRanges.map(range => parseFloat(range.min));
      const maxValues = selectedSkillRanges.map(range => parseFloat(range.max));
      const min = Math.min(...minValues);
      const max = Math.max(...maxValues);

      console.log("selectedSkillRating", min.toFixed(1), max.toFixed(1));

      selectedSkillRating({ min: min.toFixed(1), max: max.toFixed(1) });
    } else {
      selectedSkillRating({ min: '', max: '' });
    }
  }, [selectedSkillRanges]);

  const onChangeToggle = (isEnabled: boolean) => {
    setShowCustomInput(isEnabled);
  };

  const onChangeMinSkill = (val: string) => {
    const filteredVal = val.replace(regex.skillReplace, '');
    if (filteredVal === '' || regex.skillInput.test(filteredVal)) {
      setStartRange(filteredVal);
      selectedSkillRating && selectedSkillRating({ min: filteredVal });
    }
  };

  const onChangeMaxSkill = (val: string) => {
    const filteredVal = val.replace(regex.skillReplace, '');
    if (filteredVal === '' || regex.skillInput.test(filteredVal)) {
      setEndRange(filteredVal);
      selectedSkillRating && selectedSkillRating({ max: filteredVal });
    }
  };

  const handleSkillRangeUpdate = (newRanges: { min: string; max: string }[]) => {
    console.log("handleSkillRangeUpdate", newRanges);

    if (selectionMode === "single") {
      // For single selection, only keep the last selected range
      setSelectedSkillRanges(newRanges.slice(-1));
    } else {
      setSelectedSkillRanges(prevRanges => {
        const uniqueRanges = [...prevRanges, ...newRanges].filter(
          (range, index, self) =>
            index === self.findIndex(r => r.min === range.min && r.max === range.max)
        );
        return uniqueRanges;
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
        <ToggleSwitch isToggled={showCustomInput} onChangeToggle={onChangeToggle} />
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
        isToggled={resetRating ? resetRating : showCustomInput}
        selectedSkill={handleSkillRangeUpdate}
        style={ratingListStyle}
        SkillLevelRangeData={SkillLevelRangeData}
        setRatingRangeData={setRatingRangeData}
        scrollEnabled={scrollEnabled}
        isBackPress={isBackPress}
        selectionMode={selectionMode} // Pass selectionMode
      />
    </View>
  );
};

export default SkillRatingsFilter;
