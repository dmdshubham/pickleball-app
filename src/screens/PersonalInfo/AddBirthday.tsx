import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import DatePicker from '@components/DatePicker';
import RNCheckBox from '@components/Checkbox';
import Text from '@components/Text';
import { Labels } from '@constants/labels';

const AddBirthday = ({ fromYourProfile }: { fromYourProfile?: boolean }) => {
  const [age, setAge] = useState(null);
  const handleAgeChange = (calculatedAge: React.SetStateAction<null>) => {
    setAge(calculatedAge);
  };

  return (
    <View>
      <DatePicker onAgeChange={handleAgeChange} />
      <RNCheckBox
        title={Labels.onboarding.Step_Three_Check}
        intialState={true}
        callBack={() => {}}
      />
      <Text
        style={styles.ageNote}
        content={Labels.onboarding.Step_Three_Note}
      />
      {!fromYourProfile && age !== null ? (
        <View style={styles.ageContainer}>
          <Text
            style={styles.ageNote}
            content={`${Labels.onboarding.Age} ${age}`}
          />
        </View>
      ) : null}
    </View>
  );
};
export default AddBirthday;
