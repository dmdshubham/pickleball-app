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
  editProfile,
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
            editProfile ? { height: 16, width: 16, borderRadius: 5 } : null,

            {
              borderColor: isChecked ? theme.colors.linkColor : Color.lightGrey,
            },
          ]}>
          {isChecked ? (
            <CheckYello editProfile color={theme.colors.linkColor} />
          ) : null}
        </TouchableOpacity>
        <Text
          content={'Labels.myAccount.showAgeToPublic'}
          style={globalStyles.secondaryText}
        />
      </View>
    </View>
  );
};
export default AddBirthday;
