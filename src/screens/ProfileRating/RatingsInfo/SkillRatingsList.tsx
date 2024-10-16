import { FlatList, ViewStyle } from 'react-native';
import { useState } from 'react';
import { SkillLevelRange } from '@constants/common';
import RenderRange from '../RenderRange';

const SkillRatingsList = ({ style }: { style: ViewStyle }) => {
  const [ratingRangeData, setRatingRangeData] = useState([...SkillLevelRange]);

  const onSelect = (label: string) => {
    ratingRangeData.forEach(item => {
      if (item.label === label) {
        item.isSelect = !item.isSelect;
      } else {
        item.isSelect = false;
      }
    });
    setRatingRangeData([...ratingRangeData]);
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
      keyExtractor={(item) => item.label}
    />
  );
};

export default SkillRatingsList;
