import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import DatePicker from '@components/DatePicker';
import Text from '@components/Text';
import { AddBirthdayProps } from './types';
import CheckYello from '@assets/images/checkYellow';
import { commonStyles } from '@styles/globalStyles';
import { Color, Fonts, FontSizes } from '@constants/common';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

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
            {
              borderColor: isChecked ? theme.colors.linkColor : Color.lightGrey,
            },
          ]}>
          {isChecked ? <CheckYello color={theme.colors.linkColor} /> : null}
        </TouchableOpacity>
        <Text
          content={'Labels.onboarding.Step_Three_Check'}
          style={globalStyles.secondaryText}
        />
      </View>
      <Text
        content={`${t('Labels.onboarding.Step_Three_Note')}`}
        color={theme.colors.text}
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        style={styles.howItLooksText}
      />

      {age !== null ? (
        <View style={[styles.ageContainer]}>
          <Text
            style={styles.ageNote}
            content={
              isChecked
                ? `${t('Labels.onboarding.Age')} ${age}`
                : `${t('Labels.onboarding.Age')} ${Number(age) >= 5 ? `${age - 5}-${age + 5}` : `0-${age + 5}`}`
            }
          />
        </View>
      ) : null}
    </View>
  );
};
export default AddBirthday;
