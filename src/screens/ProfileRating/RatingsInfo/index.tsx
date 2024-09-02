import { ArrowDown, ArrowUp } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { TouchableOpacity, View, FlatList } from 'react-native';
import { styles } from './styles';
import { useState } from 'react';
import { RatingRange } from '@constants/common';
import RenderRange from '../RenderRange';

const ratingRange = [
  {
    label: Labels.ratings.Novice,
    range: RatingRange.noive,
    note: Labels.ratings.Novice_Note,
    isSelect: false,
  },
  {
    label: Labels.ratings.Intermediate,
    range: RatingRange.intermediate,
    note: Labels.ratings.Intermediate_Note,
    isSelect: false,
  },
  {
    label: Labels.ratings.Advanced,
    range: RatingRange.advanced,
    note: Labels.ratings.Advanced_Note,
    isSelect: false,
  },
  {
    label: Labels.ratings.Expert,
    range: RatingRange.expert,
    note: Labels.ratings.Expert_Note,
    isSelect: false,
  },
  {
    label: Labels.ratings.Pro,
    range: RatingRange.pro,
    note: Labels.ratings.Pro_Note,
    isSelect: false,
  },
];

const RatingsInfo = () => {
  const [isRatingInfoVisible, setIsRatingInfoVisible] =
    useState<boolean>(false);

  const [ratingRangeData, setRatingRangeData] = useState([...ratingRange]);

  const onSelect = (label: string) => {
    ratingRange.forEach(item => {
      if (item.label === label) {
        item.isSelect = !item.isSelect;
      } else {
        item.isSelect = false;
      }
    });
    setRatingRangeData([...ratingRange]);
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
    <>
      <View
        style={[
          styles.rateYourSelfContainer,
          styles.marginTop32,
          styles.marginBottom8,
        ]}>
        <Text
          content={Labels.ratings.What_Rating_Am_I}
          style={globalStyles.header2}
        />
        <TouchableOpacity
          onPress={() => setIsRatingInfoVisible(!isRatingInfoVisible)}>
          {isRatingInfoVisible ? <ArrowUp /> : <ArrowDown />}
        </TouchableOpacity>
      </View>
      {isRatingInfoVisible && (
        <FlatList
          data={ratingRangeData}
          renderItem={renderItem}
          keyExtractor={(item) => item.label}
        />
      )}
    </>
  );
};

export default RatingsInfo;
