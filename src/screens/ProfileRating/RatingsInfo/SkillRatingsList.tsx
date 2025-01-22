import { FlatList, ViewStyle } from 'react-native';
import { useCallback, useEffect } from 'react';
import {
  ProMaxLevel,
  ProMinLevel,
  RatingRange,
} from '@constants/common';
import RenderRange from '../RenderRange';
import { useFocusEffect } from '@react-navigation/native';
import { SkillSelectionMode } from '@enums/ENUM';
import { SkillLevelRangeItem } from '@components/Filters/types';

interface SkillRatingsListProps {
  selectedSkill: (val: { min: string; max: string }[]) => void;
  isToggled?: boolean;
  style?: ViewStyle;
  SkillLevelRangeData?: SkillLevelRangeItem[];
  setRatingRangeData: any;
  scrollEnabled?: boolean;
  isBackPress?: boolean;
  selectionMode?: SkillSelectionMode.single | SkillSelectionMode.multiple;
}

const SkillRatingsList = ({
  selectedSkill,
  style,
  isToggled,
  SkillLevelRangeData,
  setRatingRangeData,
  scrollEnabled = true,
  isBackPress,
  selectionMode = SkillSelectionMode.single, // Added selectionMode prop, default to multiple
}: SkillRatingsListProps) => {
  useFocusEffect(
    useCallback(() => {
      !isBackPress ? setRatingRangeData(SkillLevelRangeData) : null;
    }, [isBackPress]),
  );

  useEffect(() => {
    if (isToggled) {
      const resetData = SkillLevelRangeData?.map(item => ({
        ...item,
        isSelect: false,
      }));
      setRatingRangeData(resetData);
      selectedSkill([]);
    }
  }, [isToggled]);

  const onSelect = (label: string, range: string) => {
    let updatedData = SkillLevelRangeData?.map(item => {
      if (item.label === label) {
        return {
          ...item,
          isSelect:
            selectionMode === SkillSelectionMode.single ? true : !item.isSelect,
        };
      }
      return selectionMode === SkillSelectionMode.single
        ? { ...item, isSelect: false }
        : item;
    });

    if (selectionMode === SkillSelectionMode.single) {
      // Ensure only one item can be selected
      updatedData = updatedData?.map(item =>
        item.label === label
          ? { ...item, isSelect: true }
          : { ...item, isSelect: false },
      );
    }

    setRatingRangeData(updatedData);

    const selectedRanges = updatedData
      ?.filter(item => item.isSelect)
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

    selectedSkill(selectedRanges ? selectedRanges : []);
  };

  const renderItem = ({ item }: { item: SkillLevelRangeItem }) => (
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
