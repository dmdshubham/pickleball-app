import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingFooter from '../../components/Footer/Onboarding';
import { Buttons, Labels } from '../../constants/labels';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { Days } from '@enums/ENUM';
import { Steps } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import DropdownList from '../../components/DropdownList';
import TimeZoneList from '../../data/timezoneList.json';
import StepHeader from '@components/StepHeader';
import ProgressView from '@components/ProgressView';
import { FINAL_SUCCESS } from '@constants/screens';
import RenderSelectTime from './RenderSelectTime';
import RenderAvailability from './RenderAvailability';
import { AvailabilityProps } from '@types/common';
import { useSaveAvailableTime } from './hooks/useSaveAvailableTime';
import { useGetAvailableTime } from './hooks/useGetAvailableTime';

const ProfileAvailability = ({
  fromAddAvailability,
  handleClose,
}: AvailabilityProps) => {
  const [availableDay, setAvailableDay] = useState('');
  const [selectTimeVisible, setSelectTimeVisible] = useState(false);
  const [days, setDays] = useState(Days);
  const navigation = useNavigation();
  const { saveAvailability, loading, data } = useSaveAvailableTime();
  const { availableData, getData } = useGetAvailableTime();

  const timeZoneList = TimeZoneList;
  useEffect(() => {
    getData();
  }, [data]);

  const handleBackPress = () => setSelectTimeVisible(false);

  useEffect(() => {
    if (availableData) {
      const update = days.map(dayObj => {
        if (availableData[dayObj.day]) {
          return {
            ...dayObj,
            availableTimes: availableData[dayObj.day],
          };
        }
        return dayObj;
      });
      setDays(update);
    }
  }, [availableData]);

  const saveAvailableTime = (timeDuration: string) => {
    const timeFrom = `${timeDuration.split('-')[0].trim()}:00`;
    const timeTo = `${timeDuration.split('-')[1].trim()}:00`;

    const params = {
      dow: availableDay,
      time_from: timeFrom,
      time_to: timeTo,
    };
    saveAvailability(params);
    setSelectTimeVisible(false);
  };

  const handleAvailability = (availableDay: string) => {
    setAvailableDay(availableDay);
    setSelectTimeVisible(true);
  };

  const handleRemove = (day: string, timeIndex: number) => {
    const updatedDays = days.map(d => {
      if (d.day === day) {
        const updatedTimes = d.availableTimes.filter(
          (_, index) => index !== timeIndex,
        );
        return { ...d, availableTimes: updatedTimes };
      }
      return d;
    });
    setDays(updatedDays);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      {!fromAddAvailability ? (
        <ProgressView step={Steps.Step8} totalSteps={Steps.Step8} />
      ) : null}
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {selectTimeVisible ? (
          <RenderSelectTime
            handleBackPress={handleBackPress}
            saveAvailableTime={saveAvailableTime}
          />
        ) : null}
        <StepHeader
          heading={
            fromAddAvailability
              ? Labels.setStatus.Select_Days_Times
              : Labels.availability.Availability_Header
          }
          subHeading={
            !availableData
              ? Labels.availability.Availability_Description
              : Labels.availability.Availability_Select_Description
          }
        />
        {!fromAddAvailability ? (
          <Text
            content={Labels.availability.Time_Zone}
            style={[globalStyles.header2, styles.marginTop24]}
          />
        ) : null}

        {!fromAddAvailability ? (
          <DropdownList
            dataList={timeZoneList}
            firstItem={timeZoneList[3].label}
          />
        ) : null}
        {days.map((item, index) =>
          RenderAvailability(item, handleAvailability, handleRemove, index),
        )}
      </ScrollView>
      <View style={[globalStyles.footer, styles.footerBg]}>
        <OnboardingFooter
          onBackPress={() => {
            fromAddAvailability ? handleClose() : navigation.goBack();
          }}
          onNextPress={() => {
            fromAddAvailability
              ? handleClose()
              : navigation.navigate(FINAL_SUCCESS);
          }}
          backTitle={fromAddAvailability ? Buttons.CANCEL : Buttons.BACK}
          nextTitle={fromAddAvailability ? Buttons.SAVE : Buttons.NEXT}
        />
      </View>
    </View>
  );
};

export default ProfileAvailability;
