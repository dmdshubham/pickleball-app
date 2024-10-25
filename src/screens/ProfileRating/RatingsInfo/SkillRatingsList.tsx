import { FlatList, ViewStyle } from 'react-native';
import { useEffect, useState } from 'react';
import { SkillLevelRange } from '@constants/common';
import RenderRange from '../RenderRange';

const SkillRatingsList = ({
  selectedSkill,
  style,
  isToggled,
}: {
  selectedSkill: (val: { min: string; max: string } | null) => void;
  isToggled?: boolean;
  style: ViewStyle;
}) => {
  const [ratingRangeData, setRatingRangeData] = useState([...SkillLevelRange]);

  useEffect(() => {
    if (isToggled) {
      ratingRangeData.forEach(item => {
        item.isSelect = false;
      });
      setRatingRangeData([...ratingRangeData]);
      selectedSkill(null);
    }
  }, [isToggled]);

  const onSelect = (label: string, range: string) => {
    ratingRangeData.forEach(item => {
      if (item.label === label) {
        item.isSelect = !item.isSelect;
      } else {
        item.isSelect = false;
      }
    });
    setRatingRangeData([...ratingRangeData]);
    const [min, max] = range.includes('-')
      ? range.split('-').map(String)
      : [String(range), String(range)];
    selectedSkill({
      min: min,
      max: max,
    });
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
