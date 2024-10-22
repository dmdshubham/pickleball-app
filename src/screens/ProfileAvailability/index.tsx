import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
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
import { useDeleteAvailableTime } from './hooks/useDeleteAvailableTime';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { alertBox } from '@utils/commonUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const ProfileAvailability = ({
  fromAddAvailability,
  handleClose,
  route,
}: AvailabilityProps) => {
  const [availableDay, setAvailableDay] = useState('');
  const [selectTimeVisible, setSelectTimeVisible] = useState(false);
  const [days, setDays] = useState(Days);
  const navigation = useNavigation();
  const { saveAvailability, data } = useSaveAvailableTime();
  const { deleteAvailability, deleteData } = useDeleteAvailableTime();
  const { availableData, getData, loading } = useGetAvailableTime();

  const timeZoneList = TimeZoneList;
  useEffect(() => {
    getData();
  }, [data, deleteData]);

  const handleBackPress = () => setSelectTimeVisible(false);

  useEffect(() => {
    if (availableData) {
      const updatedDays = days.map(dayItem => {
        const availableTimesForDay = availableData
          .filter(data => data.dow === dayItem.day)
          .map(data => ({
            id: data.id,
            time_from: data.time_from,
            time_to: data.time_to,
            uuid: data.uuid,
          }));

        return {
          ...dayItem,
          availableTimes: availableTimesForDay,
        };
      });
      setDays(updatedDays);
    }
  }, [availableData]);

  const saveAvailabileTime = (timeDuration: string) => {
    const timeFrom = `${timeDuration.split('-')[0].trim()}:00`;
    const timeTo = `${timeDuration.split('-')[1].trim()}:00`;

    const params = {
      dow: availableDay,
      time_from: timeFrom,
      time_to: timeTo,
    };
    saveAvailability(params);
  };
  const saveAvailableTime = (timeDuration: string, selectedDay: string) => {
    const timeFrom = `${timeDuration.split('-')[0].trim()}:00`;
    const timeTo = `${timeDuration.split('-')[1].trim()}:00`;

    if (timeFrom === timeTo) {
      alertBox({
        title: Labels.availability.Alert_Select_Valid_Time_Title,
        message: Labels.availability.Alert_Select_Valid_Time,
      });
    } else {
      let duplicate = false;

      const selectedDayData = days.find(item => item.day === selectedDay);

      if (selectedDayData) {
        selectedDayData.availableTimes.map(i => {
          if (i.time_from === timeFrom && i.time_to === timeTo) {
            duplicate = true;
            alertBox({
              title: Labels.availability.Alert_Select_Another_Time_Title,
              message: Labels.availability.Alert_Select_Another_Time,
            });
          }
        });
      }

      if (!duplicate) {
        saveAvailabileTime(timeDuration);
        setSelectTimeVisible(false);
      }
    }
  };

  const handleAvailability = (availableDay: string) => {
    setAvailableDay(availableDay);
    setSelectTimeVisible(true);
  };

  const handleRemove = (id: string) => {
    const params = {
      id: id,
    };
    deleteAvailability(params);
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <ActivityIndicatorComponent visible={loading} />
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
                ? 'Labels.setStatus.Select_Days_Times'
                : 'Labels.availability.Availability_Header'
            }
            subHeading={
              !availableData
                ? 'Labels.availability.Availability_Description'
                : 'Labels.availability.Availability_Select_Description'
            }
          />
          {/* TODO: time being disabling, if required in future will enable 
          {!fromAddAvailability ? (
            <Text
              content={'Labels.availability.Time_Zone'}
              style={[globalStyles.header2, styles.marginTop24]}
            />
          ) : null}

          {!fromAddAvailability ? (
            <DropdownList
              dataList={timeZoneList}
              firstItem={timeZoneList[3].label}
            />
          ) : null} */}
          {days.map((item, index) =>
            RenderAvailability(item, handleAvailability, handleRemove, index),
          )}
        </ScrollView>
        <View style={[globalStyles.footer, styles.footerBg]}>
          {route?.params?.fromMyAccount ? null : (
            <OnboardingFooter
              onBackPress={() => {
                fromAddAvailability ? handleClose() : navigation.goBack();
              }}
              onNextPress={() => {
                fromAddAvailability
                  ? handleClose()
                  : navigation.navigate(FINAL_SUCCESS);
              }}
              backTitle={
                fromAddAvailability ? 'Buttons.CANCEL' : 'Buttons.BACK'
              }
              nextTitle={fromAddAvailability ? 'Buttons.SAVE' : 'Buttons.NEXT'}
            />
          )}
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileAvailability;
