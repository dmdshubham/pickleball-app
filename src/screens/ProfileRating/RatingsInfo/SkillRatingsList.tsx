import { FlatList } from 'react-native';
import { useState } from 'react';
import { SkillLevelRange } from '@constants/common';
import RenderRange from '../RenderRange';

const SkillRatingsList = () => {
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
    RenderRange(
      item.label,
      item.range,
      item.note,
      onSelect,
      item.isSelect,
    )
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
