import React, { useState } from 'react';
import { View } from 'react-native';
import Text from '../../../../../components/Text';
import { Labels } from '../../../../../constants/labels';
import DatePicker from '../../../../../components/DatePicker';
import RNCheckBox from '../../../../../components/Checkbox';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';

const StepThree = () => {
  const navigation = useNavigation();

  const [age, setAge] = useState(null);

  const handleAgeChange = (calculatedAge) => {
    setAge(calculatedAge);
  };

  return (
    <View>
      <DatePicker onAgeChange={handleAgeChange} />
      <RNCheckBox title={Labels.onboarding.Step_Three_Check} intialState={true} callBack={() => { }} />
      <Text style={styles.ageNote} content={Labels.onboarding.Step_Three_Note} />
      {age !== null && <View style={styles.ageContainer}>
        <Text style={styles.ageNote} content={`${Labels.onboarding.Age} ${age}`} />
      </View>}
    </View>
  );
};
export default StepThree;
