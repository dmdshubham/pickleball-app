import { ArrowDown, ArrowUp } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useState } from 'react';
import SkillRatingsList from './SkillRatingsList';
import { SkillLevelRange } from '@constants/common';

const RatingsInfo = () => {
  const [isRatingInfoVisible, setIsRatingInfoVisible] =
    useState<boolean>(false);
  const [SkillLevelRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const [selectedSkillRange, setSelectedSkillRange] = useState<{
    min?: string;
    max?: string;
  } | null>();
  return (
    <>
      <TouchableOpacity
        onPress={() => setIsRatingInfoVisible(!isRatingInfoVisible)}>
        <View
          style={[
            styles.rateYourSelfContainer,
            styles.marginTop32,
            styles.marginBottom8,
          ]}>
          <Text
            content={'Labels.ratings.What_Rating_Am_I'}
            style={globalStyles.header2}
          />
          {isRatingInfoVisible ? <ArrowUp /> : <ArrowDown />}
        </View>
      </TouchableOpacity>
      {isRatingInfoVisible && (
        <SkillRatingsList
          SkillLevelRangeData={SkillLevelRangeData}
          setRatingRangeData={setRatingRangeData}
          selectedSkill={setSelectedSkillRange}
        />
      )}
    </>
  );
};

export default RatingsInfo;
