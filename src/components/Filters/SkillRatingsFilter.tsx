import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import Text from '@components/Text';
import SkillRatingsList from '@screens/ProfileRating/RatingsInfo/SkillRatingsList';
import { createStyles } from './styles';
import { Color, CountInt, Fonts, FontSizes, Length } from '@constants/common';
import ToggleSwitch from '@components/ToggleSwitch';
import { KeyboardType, SkillSelectionMode } from '@enums/ENUM';
import { alertBox, regex } from '@utils/commonUtils';
import { useTranslation } from 'react-i18next';
import { SkillRatingProps } from './types';
import { useTheme } from '@styles/theme/ThemeProvider';

const SkillRatingsFilter = ({
  ratingListStyle,
  selectedSkillRating,
  SkillLevelRangeData,
  setRatingRangeData,
  scrollEnabled = true,
  resetRating,
  isBackPress,
  skillLevel,
  selectionMode = SkillSelectionMode.single, // Added selectionMode prop, default to single
}: SkillRatingProps) => {
  const { t } = useTranslation();
  const [showCustomInput, setShowCustomInput] = useState(resetRating || false);
  const [selectedSkillRanges, setSelectedSkillRanges] = useState<
    { min: string; max: string }[]
  >([]);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [startRange, setStartRange] = useState<string>('');
  const [endRange, setEndRange] = useState<string>('');

  useEffect(() => {
    if (selectedSkillRanges.length > Length.length0) {
      const minValues = selectedSkillRanges.map(range => parseFloat(range.min));
      const maxValues = selectedSkillRanges.map(range => parseFloat(range.max));
      const min = Math.min(...minValues);
      const max = Math.max(...maxValues);

      selectedSkillRating &&
        selectedSkillRating({
          min: min.toFixed(CountInt.count1),
          max: max.toFixed(CountInt.count1),
        });
    } else {
      if (resetRating) {
        setStartRange(skillLevel?.min?.toString() ?? '');
        setEndRange(skillLevel?.max?.toString() ?? '');
      }
    }
  }, [selectedSkillRanges]);

  useEffect(() => {
    setShowCustomInput(resetRating ?? false);
  }, [resetRating]);

  const onChangeToggle = (isEnabled: boolean) => {
    setSelectedSkillRanges([]);
    setShowCustomInput(isEnabled);
  };

  const onChangeMinSkill = (val: string) => {
    const filteredVal = val.replace(regex.skillReplace, '');
    if (filteredVal === '' || regex.skillInput.test(filteredVal)) {
      setStartRange(filteredVal);
      selectedSkillRating &&
        selectedSkillRating({ min: filteredVal, max: endRange });
    }
  };

  const onChangeMaxSkill = (val: string) => {
    const filteredVal = val.replace(regex.skillReplace, '');
    if (filteredVal === '' || regex.skillInput.test(filteredVal)) {
      setEndRange(filteredVal);
      selectedSkillRating &&
        selectedSkillRating({ max: filteredVal, min: startRange });
    }
  };

  const handleSkillRangeUpdate = (
    newRanges: { min: string; max: string }[],
  ) => {
    if (selectionMode === SkillSelectionMode.single) {
      // For single selection, only keep the last selected range
      setSelectedSkillRanges(newRanges.slice(-CountInt.count1));
    } else {
      setSelectedSkillRanges(prevRanges => {
        const uniqueRanges = [...prevRanges, ...newRanges].filter(
          (range, index, self) =>
            index ===
            self.findIndex(r => r.min === range.min && r.max === range.max),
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
        <ToggleSwitch
          isToggled={showCustomInput}
          onChangeToggle={onChangeToggle}
        />
      </View>
      {showCustomInput && (
        <View style={styles.inputContainer}>
          <TextInput
            allowFontScaling={false}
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
            allowFontScaling={false}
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

  const setRatingResetCustom = ratings => {
    if (ratings.length) {
      let anySkillSelected = ratings.some(skillType => skillType.isSelect);
      if (anySkillSelected) {
        setShowCustomInput(false);
      }
    }
    setRatingRangeData && setRatingRangeData(ratings);
  };

  return (
    <View style={styles.skillContainer}>
      <Text
        content={'Labels.gameScreen.filterSkillLevel'}
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        color={Color.white}
        style={styles.skillOptionalText}
      />
      {/** Time being removing this note as per nick, will rollback if required in future */}
      {/* <Text
        content={'Labels.gameScreen.filterSkillDesc'}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        color={Color.white}
        style={styles.skillDesText}
      /> */}
      <SkillRatingsList
        isToggled={showCustomInput}
        selectedSkill={handleSkillRangeUpdate}
        style={ratingListStyle}
        SkillLevelRangeData={SkillLevelRangeData}
        setRatingRangeData={ratings => setRatingResetCustom(ratings)}
        scrollEnabled={scrollEnabled}
        isBackPress={isBackPress}
        selectionMode={selectionMode} // Pass selectionMode
      />
      {CustomLevelToggle()}
    </View>
  );
};

export default SkillRatingsFilter;
