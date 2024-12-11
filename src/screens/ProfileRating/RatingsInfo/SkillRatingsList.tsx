import { FlatList, ViewStyle } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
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
}: {
  selectedSkill: (val: { min: string; max: string } | null) => void;
  isToggled?: boolean;
  style?: ViewStyle;
  SkillLevelRangeData: any;
  setRatingRangeData: any;
  scrollEnabled?: boolean;
  isBackPress?: boolean;
}) => {
  // const [ratingRangeData, setRatingRangeData] = useState(initialSelection);

  useFocusEffect(
    useCallback(() => {
      // setRatingRangeData(JSON.parse(JSON.stringify(SkillLevelRange)));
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
      selectedSkill(null);
    }
  }, [isToggled]);

  const onSelect = (label: string, range: string) => {
    const updatedData = SkillLevelRangeData.map(item => ({
      ...item,
      isSelect: item.label === label ? !item.isSelect : false,
    }));
    setRatingRangeData(updatedData);

    const selectedItem = updatedData.find(item => item.label === label);
    if (selectedItem?.isSelect) {
      let [min, max] = range.includes('-')
        ? range.split('-').map(String)
        : [String(range), String(range)];
      if(range === RatingRange.pro){
        min = ProMinLevel;
        max = ProMaxLevel;
      }
      selectedSkill({ min, max });
    } else {
      selectedSkill({ min: '', max: '' });
    }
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
