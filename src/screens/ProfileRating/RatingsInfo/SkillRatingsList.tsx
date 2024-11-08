import { FlatList, ViewStyle } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import { SkillLevelRange } from '@constants/common';
import RenderRange from '../RenderRange';
import { useFocusEffect } from '@react-navigation/native';

const SkillRatingsList = ({
  selectedSkill,
  style,
  isToggled,
}: {
  selectedSkill: (val: { min: string; max: string } | null) => void;
  isToggled?: boolean;
  style: ViewStyle;
}) => {
  const [ratingRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );

  useFocusEffect(
    useCallback(() => {
      setRatingRangeData(JSON.parse(JSON.stringify(SkillLevelRange)));
    }, []),
  );

  useEffect(() => {
    if (isToggled) {
      const resetData = ratingRangeData.map(item => ({
        ...item,
        isSelect: false,
      }));
      setRatingRangeData(resetData);
      selectedSkill(null);
    }
  }, [isToggled]);

  const onSelect = (label: string, range: string) => {
    const updatedData = ratingRangeData.map(item => ({
      ...item,
      isSelect: item.label === label ? !item.isSelect : false,
    }));
    setRatingRangeData(updatedData);

    const selectedItem = updatedData.find(item => item.label === label);
    if (selectedItem?.isSelect) {
      const [min, max] = range.includes('-')
        ? range.split('-').map(String)
        : [String(range), String(range)];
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
      data={ratingRangeData}
      renderItem={renderItem}
      keyExtractor={item => item.label}
      extraData={ratingRangeData}
    />
  );
};

export default SkillRatingsList;
