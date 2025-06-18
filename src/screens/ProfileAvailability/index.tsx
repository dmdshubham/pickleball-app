import React, { useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import {
  ButtonRole,
  Durations,
  Fonts,
  FontSizes,
  Length,
  Spacing,
  Steps,
  ToastEnumType,
} from '@constants/common';
import globalStyles, { commonStyles } from '@styles/globalStyles';
// TODO: time being disabling, if required in future will enable
// import Text from '@components/Text';
// import DropdownList from '../../components/DropdownList';
import StepHeader from '@components/StepHeader';
import ProgressView from '@components/ProgressView';
import { FINAL_SUCCESS, PROFILE_AVAILABILITY } from '@constants/screens';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { alertBox } from '@utils/commonUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import RenderSelectTime from './RenderSelectTime';
import RenderAvailability from './RenderAvailability';
import { AvailabilityProps } from '../../types/common';
import { useSaveAvailableTime } from './hooks/useSaveAvailableTime';
import { useGetAvailableTime } from './hooks/useGetAvailableTime';
import { useDeleteAvailableTime } from './hooks/useDeleteAvailableTime';
import OnboardingFooter from '../../components/Footer/Onboarding';
import { Labels } from '../../constants/labels';
import { Days } from '../../data/days';
import TimeZoneList from '../../data/timezoneList.json';
import { createStyles, styles } from './styles';
import { goBack, navigate } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useTheme } from '@styles/theme/ThemeProvider';
import Text from '@components/Text';
import { CrossIcon } from '@assets/images';

const ProfileAvailability = ({
  fromAddAvailability,
  handleClose,
  route,
}: AvailabilityProps) => {
  const [availableDay, setAvailableDay] = useState('');
  const [selectTimeVisible, setSelectTimeVisible] = useState(false);
  const [days, setDays] = useState(Days);
  const [isStartTime, setIsStartTime] = useState(false);
  const [isEndTime, setIsEndTime] = useState(false);
  const [timeDuration, setTimeDuration] = useState(null);
  const { saveAvailability, data } = useSaveAvailableTime();
  const { deleteAvailability, deleteData } = useDeleteAvailableTime();
  const { availableData, getData, loading } = useGetAvailableTime();
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const timeZoneList = TimeZoneList;

  const [startTimeValue, setStartTimeValue] = useState(null);
  const [endTimeValue, setEndTimeValue] = useState(null);

  useEffect(() => {
    getData();
    setStartTimeValue(null);
    setEndTimeValue(null);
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
    setAvailableDay('');
  }, [availableData]);

  const saveAvailabileTime = (timeDurationn: string) => {
    setTimeDuration(timeDurationn);
  };
  const saveAvailableTime = (timeDuration: string, selectedDay: string) => {
    const timeFrom = `${timeDuration.split('-')[0].trim()}:00`;
    const timeTo = `${timeDuration.split('-')[1].trim()}:00`;

    // Ensure that timeFrom is not equal to timeTo
    if (timeFrom === timeTo) {
      ShowGlobalToast(
        'Labels.availability.Alert_Select_Valid_Time',
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
      setStartTimeValue(null);
      setEndTimeValue(null);
      return;
    }

    let duplicate = false;

    // Find the selected day data
    const selectedDayData = days.find(item => {
      return item.day === availableDay;
    });

    // Check if there is an overlap or duplicate time slot on the selected day
    if (selectedDayData) {
      selectedDayData.availableTimes.forEach(i => {
        const existingTimeFrom = i.time_from;
        const existingTimeTo = i.time_to;
        // Convert time strings to comparable Date objects for overlap detection
        const newTimeFrom = new Date(`1970-01-01T${timeFrom}`);
        const newTimeTo = new Date(`1970-01-01T${timeTo}`);
        const existingFrom = new Date(`1970-01-01T${existingTimeFrom}`);
        const existingTo = new Date(`1970-01-01T${existingTimeTo}`);

        // Check if the new time overlaps with any existing time slot
        const isOverlap =
          (newTimeFrom >= existingFrom && newTimeFrom < existingTo) || // Start time overlaps
          (newTimeTo > existingFrom && newTimeTo <= existingTo) || // End time overlaps
          (newTimeFrom <= existingFrom && newTimeTo >= existingTo); // Completely overlaps

        if (isOverlap) {
          duplicate = true;
          alertBox({
            title: Labels.availability.Alert_Select_Another_Time_Title,
            message: Labels.availability.Alert_Select_Another_Time,
          });
          setStartTimeValue(null);
          setEndTimeValue(null);
        }
      });
    }

    if (!duplicate) {
      saveAvailabileTime(timeDuration, selectedDay);
      setSelectTimeVisible(false);
    }
  };

  const handleAvailability = (availableDay: string) => {
    setStartTimeValue(null);
    setEndTimeValue(null);
    setAvailableDay(availableDay);
  };

  const handleRemove = (id: string) => {
    const params = {
      id: id,
    };
    deleteAvailability(params);
  };

  const _handleNextPress = () => {
    if (timeDuration) {
      const timeFrom = `${timeDuration?.split('-')[0].trim()}:00`;
      const timeTo = `${timeDuration?.split('-')[1].trim()}:00`;

      const params = {
        dow: availableDay,
        time_from: timeFrom,
        time_to: timeTo,
      };
      saveAvailability(params);
      goBack();
    } else {
      goBack();
    }
  };

  return (
    <CommonSafeAreaView>
      {loading && (
        <ActivityIndicatorComponent
          withModal={false}
          visible={loading}
          style={styles.absoluteModalContainer}
        />
      )}
      <TouchableOpacity onPress={goBack} style={styles.crossIconStyle}>
        <CrossIcon />
      </TouchableOpacity>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}>
          {selectTimeVisible ? (
            <RenderSelectTime
              handleBackPress={handleBackPress}
              saveAvailableTime={saveAvailableTime}
              isStartTime={isStartTime}
              isEndTime={isEndTime}
              startTimeValue={startTimeValue}
              endTimeValue={endTimeValue}
              setStartTimeValue={setStartTimeValue}
              setEndTimeValue={setEndTimeValue}
            />
          ) : null}

          <Text
            content="Labels.setStatus.Select_Days_Times"
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontLarge2}
            lineHeight={Spacing.xLarge3}
            style={globalStyles.marginTop16}
          />
          <Text
            content="Select the days and times avaliable"
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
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
            RenderAvailability(
              item,
              handleAvailability,
              handleRemove,
              index,
              availableDay,
              setSelectTimeVisible,
              setIsStartTime,
              setIsEndTime,
              startTimeValue,
              endTimeValue,
              setAvailableDay,
              setStartTimeValue,
              setEndTimeValue,
            ),
          )}
        </ScrollView>
        <View style={[globalStyles.footer, styles.footerBg]}>
          {route?.params?.fromMyAccount ? null : (
            <OnboardingFooter
              role={
                availableData?.length > Length.length0 || timeDuration
                  ? ButtonRole.primary
                  : ButtonRole.default
              }
              onBackPress={() => {
                fromAddAvailability ? handleClose && handleClose() : goBack();
              }}
              onNextPress={() => {
                amplitudeTrackEvent(
                  amplitudeEvents.PROFILE_AVAILIBILITY,
                  userProps,
                  {
                    screenName: PROFILE_AVAILABILITY,
                  },
                );
                _handleNextPress();
              }}
              isNextDisable={
                availableData?.length > Length.length0 || timeDuration
                  ? false
                  : true
              }
              backTitle={'Buttons.CANCEL'}
              nextTitle={'Buttons.SAVE'}
            />
          )}
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileAvailability;
