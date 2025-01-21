import { FlatList, ViewStyle } from 'react-native';
import { useCallback, useEffect } from 'react';
import { ProMaxLevel, ProMinLevel, RatingRange, SkillLevelRange } from '@constants/common';
import RenderRange from '../RenderRange';
import { useFocusEffect } from '@react-navigation/native';

const SkillRatingsList = ({
  selectedSkill,
  style,
  isToggled,
  SkillLevelRangeData,
  setRatingRangeData,
  scrollEnabled = true,
  isBackPress,
  selectionMode = "single", // Added selectionMode prop, default to multiple
}: {
  selectedSkill: (val: { min: string; max: string }[]) => void;
  isToggled?: boolean;
  style?: ViewStyle;
  SkillLevelRangeData: any;
  setRatingRangeData: any;
  scrollEnabled?: boolean;
  isBackPress?: boolean;
  selectionMode?: "single" | "multiple";
}) => {
  useFocusEffect(
    useCallback(() => {
      !isBackPress ? setRatingRangeData(SkillLevelRangeData) : null;
    }, [isBackPress]),
  );

  useEffect(() => {
    if (isToggled) {
      const resetData = SkillLevelRangeData.map(item => ({
        ...item,
        isSelect: false,
      }));
      setRatingRangeData(resetData);
      selectedSkill([]);
    }
  }, [isToggled]);

  const onSelect = (label: string, range: string) => {
    let updatedData = SkillLevelRangeData.map(item => {
      if (item.label === label) {
        return { ...item, isSelect: selectionMode === "single" ? true : !item.isSelect };
      }
      return selectionMode === "single" ? { ...item, isSelect: false } : item;
    });

    if (selectionMode === "single") {
      // Ensure only one item can be selected
      updatedData = updatedData.map(item =>
        item.label === label ? { ...item, isSelect: true } : { ...item, isSelect: false },
      );
    }

    setRatingRangeData(updatedData);

    const selectedRanges = updatedData
      .filter(item => item.isSelect)
      .map(item => {
        let [min, max] = item.range.includes('-')
          ? item.range.split('-').map(String)
          : [item.range, item.range];
        if (item.range === RatingRange.pro) {
          min = ProMinLevel;
          max = ProMaxLevel;
        }
        return { min, max };
      });

    selectedSkill(selectedRanges);
  };

  const renderItem = ({ item }) => (
    <RenderRange
      label={item.label}
      range={item.range}
      note={item.note}
      onSelect={onSelect}
      isSelect={item.isSelect}
      style={style}
    />
  );

  return (
    <FlatList
      scrollEnabled={scrollEnabled}
      data={SkillLevelRangeData}
      renderItem={renderItem}
      keyExtractor={item => item.label}
      extraData={SkillLevelRangeData}
    />
  );
};

export default SkillRatingsList;
