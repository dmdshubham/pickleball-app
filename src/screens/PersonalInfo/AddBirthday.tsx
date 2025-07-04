import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import DatePicker from '@components/DatePicker';
import Text from '@components/Text';
import { AddBirthdayProps } from './types';
import CheckYello from '@assets/images/checkYellow';
import { commonStyles } from '@styles/globalStyles';
import { Color, DateFormat, Fonts, FontSizes } from '@constants/common';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import CustomeDropDown from '@components/CustomeDropDown';
import { days, months, years } from '../../data/DummyDataList';
import moment from 'moment';
import InfoCircle from '@assets/images/info-circle';

const AddBirthday = ({
  age,
  setAge,
  setDOB,
  date,
  month,
  year,
  setDate,
  setMonth,
  setYear,
  isChecked,
  editProfile,
  setIsChecked,
  error,
  isCheckVisible = true,
  allYears = years,
}: AddBirthdayProps) => {
  const handleAgeChange = (calculatedAge: React.SetStateAction<null>) => {
    setAge(calculatedAge);
  };

  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  useEffect(() => {
    if (year && month && date) {
      const birthDate = moment(
        `${year}-${month}-${date}`,
        DateFormat.YYYY_MM_DD,
      );
      const currentAge = moment().diff(birthDate, 'years');
      setAge(currentAge);
      handleAgeChange(currentAge);
      setDOB(moment(birthDate).format('YYYY-MM-DD'));
    }
  }, [date, month, year]);
  return (
    <View>
      <View style={styles.datePicker}>
        <View style={styles.width30}>
          <CustomeDropDown
            data={months}
            value={month}
            setValue={setMonth}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
          />
        </View>
        <View style={styles.width30}>
          <CustomeDropDown
            data={days}
            value={date}
            setValue={setDate}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
          />
        </View>
        <View style={styles.width30}>
          <CustomeDropDown
            data={allYears}
            value={year}
            setValue={setYear}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
          />
        </View>
      </View>

      {error && (
        <View style={styles.errorBoxView}>
          <InfoCircle />
          <Text content={t(error)} style={styles.errorText} />
        </View>
      )}

      {isCheckVisible ? (
        <View style={styles.checkBoxView}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setIsChecked(!isChecked)}
            style={[
              styles.check,
              editProfile ? { height: 16, width: 16, borderRadius: 5 } : null,

              {
                borderColor: isChecked
                  ? theme.colors.linkColor
                  : Color.lightGrey,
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
      ) : null}
    </View>
  );
};
export default AddBirthday;
