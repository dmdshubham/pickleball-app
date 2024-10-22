import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import DatePicker from '@components/DatePicker';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { AddBirthdayProps } from './types';
import CheckYello from '@assets/images/checkYellow';
import globalStyles from '@styles/globalStyles';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';

const AddBirthday = ({
  age,
  setAge,
  setDOB,
  date,
  month,
  year,
  isChecked,
  setIsChecked,
}: AddBirthdayProps) => {
  const handleAgeChange = (calculatedAge: React.SetStateAction<null>) => {
    setAge(calculatedAge);
  };
  const { t } = useTranslation();
  return (
    <View>
      <DatePicker
        onAgeChange={handleAgeChange}
        setDOB={setDOB}
        date={date}
        month={month}
        year={year}
      />
      <View style={styles.checkBoxView}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setIsChecked(!isChecked)}
          style={[
            styles.check,
            { borderColor: isChecked ? Color.arcticLime : Color.lightGrey },
          ]}>
          {isChecked ? <CheckYello /> : null}
        </TouchableOpacity>
        <Text
          content={'Labels.onboarding.Step_Three_Check'}
          style={globalStyles.secondaryText}
        />
      </View>

      {age !== null ? (
        <View
          style={[styles.ageContainer, !isChecked ? styles.width120 : null]}>
          <Text
            style={styles.ageNote}
            content={
              isChecked
                ? `${t('Labels.onboarding.Age')} ${age}`
                : `${t('Labels.onboarding.Age')} ${age - 5}-${age + 5}`
            }
          />
        </View>
      ) : null}
    </View>
  );
};
export default AddBirthday;
