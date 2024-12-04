import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { ButtonRole, Steps } from '@constants/common';
import globalStyles from '@styles/globalStyles';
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
import { styles } from './styles';
import { goBack, navigate } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { updateUserDetail } from '@screens/PersonalInfo/reducers/updateUserDetailsSlice';
import { Status } from '@enums/ENUM';

const ProfileAvailability = ({
  fromAddAvailability,
  handleClose,
  route,
}: AvailabilityProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const [availableDay, setAvailableDay] = useState('');
  const [selectTimeVisible, setSelectTimeVisible] = useState(false);
  const [days, setDays] = useState(Days);
  const { saveAvailability, data } = useSaveAvailableTime();
  const { deleteAvailability, deleteData } = useDeleteAvailableTime();
  const { availableData, getData, loading } = useGetAvailableTime();
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState<boolean>(false);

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

    // Ensure that timeFrom is not equal to timeTo
    if (timeFrom === timeTo) {
      alertBox({
        title: t('Labels.availability.Alert_Select_Valid_Time_Title'),
        message: t('Labels.availability.Alert_Select_Valid_Time'),
      });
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
        }
      });
    }

    if (!duplicate) {
      saveAvailabileTime(timeDuration, selectedDay);
      setSelectTimeVisible(false);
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

  const isNextDisabled = fromAddAvailability
    ? false
    : availableData?.length === 0
      ? true
      : false;

  const nextButtonRole = fromAddAvailability
    ? ButtonRole.primary
    : availableData?.length > 0
      ? ButtonRole.primary
      : ButtonRole.default;

  const _handleNextPress = () => {
    setIsLoading(true);
    const params = {
      profile_step: Steps.Step7,
    };
    dispatch(updateUserDetail(params))
      .then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          navigate(FINAL_SUCCESS);
        }
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <CommonSafeAreaView>
      {(loading || isLoading) && (
        <ActivityIndicatorComponent
          withModal={false}
          visible={loading}
          style={styles.absoluteModalContainer}
        />
      )}
      <View style={styles.container}>
        {!fromAddAvailability ? (
          <ProgressView step={Steps.Step7} totalSteps={Steps.Step7} />
        ) : null}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}>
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
              isNextDisable={isNextDisabled}
              role={nextButtonRole}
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
                fromAddAvailability
                  ? handleClose && handleClose()
                  : _handleNextPress();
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
