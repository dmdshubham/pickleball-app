import { ArrowDown, ArrowUp } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useState } from 'react';
import SkillRatingsList from './SkillRatingsList';

const RatingsInfo = () => {
  const [isRatingInfoVisible, setIsRatingInfoVisible] =
    useState<boolean>(false);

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
        <SkillRatingsList />
      )}
    </>
  );
};

export default RatingsInfo;
