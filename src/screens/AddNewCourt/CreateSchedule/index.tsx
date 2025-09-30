/* eslint-disable complexity */
import { DeleteTrashIcon, PlusWhite } from '@assets/images';
import CloseGray from '@assets/images/closeGray';
import React, { useState, useEffect } from 'react';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import OnboardingFooter from '@components/Footer/Onboarding';
import {
  ButtonRole,
  Height,
  Length,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import { goBack, navigate } from '@utils/navUtils';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import TimePicker from '../TimePicker';
import { createStyles } from './style';
import useAddCourtDetails from '@redux/hooks/useAddCourtDetails';
import * as screens from '@constants/screens';
import { useRoute } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { convert12HourFormat, convertTo24HourFormat } from '@utils/commonUtils';
import {
  ApiPayload,
  Availability,
  LocationAvailability,
  ScheduleInput,
  ScheduleState,
} from './type';
import { daysOfWeek } from '../../../data/DummyDataList';
import { ShowGlobalToast } from '@utils/toastProvider';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { DeleteWithCrossIcon } from '@assets/images/deleteWithCross';

const transformScheduleToApiPayload = (
  scheduleInput: ScheduleInput,
): ApiPayload => {
  const availabilities: Availability[] = [];

  for (const [day, timeSlots] of Object.entries(scheduleInput)) {
    if (timeSlots.length > 0) {
      timeSlots.forEach(slot => {
        if (!slot.startTime || !slot.endTime) return;
        const start_time = convertTo24HourFormat(slot.startTime);
        const end_time = convertTo24HourFormat(slot.endTime);
        availabilities.push({
          day,
          start_time,
          end_time,
        });
      });
    }
  }
  return {
    location_availabilities: availabilities,
  };
};

const isValidTime = (time: string | null): boolean => {
  return time !== null && time !== '';
};

const isTimeGreater = (time1: string, time2: string): boolean => {
  const t1 = convertTo24HourFormat(time1);
  const t2 = convertTo24HourFormat(time2);
  return t1 > t2;
};

const areDuplicateTimeSlots = (slot1: any, slot2: any): boolean => {
  if (
    !slot1.startTime ||
    !slot1.endTime ||
    !slot2.startTime ||
    !slot2.endTime
  ) {
    return false;
  }
  return (
    slot1.startTime === slot2.startTime ||
    slot1.endTime === slot2.endTime ||
    slot1.startTime === slot2.endTime ||
    slot1.endTime === slot2.startTime
  );
};

const CourtSchedule: React.FC = () => {
  const { loading, updateCourtDetails } = useAddCourtDetails();

  const route = useRoute();
  const {
    courtId = null,
    locationAvailabilities,
    isEdit = false,
  } = route.params || {};

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({});
  const [schedule, setSchedule] = useState<ScheduleState>({
    Sunday: [],
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
  });
  const [isFormValid, setIsFormValid] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hadExistingAvailabilities, setHadExistingAvailabilities] =
    useState<boolean>(false);

  useEffect(() => {
    if (courtId) {
      loadExistingSchedule();
    } else {
      setIsLoading(false);
    }
  }, [courtId]);

  useEffect(() => {
    validateForm();
  }, [schedule]);

  const loadExistingSchedule = async () => {
    setIsLoading(true);
    try {
      const existingAvailabilities = locationAvailabilities || [];
      setHadExistingAvailabilities(existingAvailabilities.length > 0);
      const newSchedule = { ...schedule };
      const newExpandedDays = { ...expandedDays };

      const availabilitiesByDay = existingAvailabilities.reduce(
        (acc, availability) => {
          const { day } = availability;
          if (!acc[day]) {
            acc[day] = [];
          }
          acc[day].push(availability);
          return acc;
        },
        {} as Record<string, LocationAvailability[]>,
      );

      Object.entries(availabilitiesByDay).forEach(
        ([day, dayAvailabilities]) => {
          if (dayAvailabilities?.length > 0) {
            newExpandedDays[day] = true;

            newSchedule[day] = dayAvailabilities?.map(availability => ({
              startTime: convert12HourFormat(availability.start_time),
              endTime: convert12HourFormat(availability.end_time),
              id: availability.ID,
            }));
          }
        },
      );

      setSchedule(newSchedule);
      setExpandedDays(newExpandedDays);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    // Allow saving when editing and user removed all existing slots
    const totalSlots = Object.values(schedule).reduce(
      (sum, slots) => sum + slots.length,
      0,
    );
    if (isEdit && hadExistingAvailabilities && totalSlots === 0) {
      setIsFormValid(true);
      return true;
    }

    let hasValidTimeSlot = false;
    let isValid = true;

    for (const [day, timeSlots] of Object.entries(schedule)) {
      if (timeSlots.length === 0) continue;

      for (let i = 0; i < timeSlots.length; i++) {
        const slot = timeSlots[i];
        if (isValidTime(slot.startTime) && isValidTime(slot.endTime)) {
          hasValidTimeSlot = true;

          if (
            slot.startTime &&
            slot.endTime &&
            !isTimeGreater(slot.endTime, slot.startTime)
          ) {
            isValid = false;
          }

          for (let j = i + 1; j < timeSlots.length; j++) {
            if (areDuplicateTimeSlots(slot, timeSlots[j])) {
              isValid = false;
            }
          }
        }
      }
    }

    setIsFormValid(hasValidTimeSlot && isValid);
    return hasValidTimeSlot && isValid;
  };

  const handleResetSchedule = () => {
    setSchedule({
      Sunday: [],
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: [],
      Saturday: [],
    });
    setExpandedDays({});
  };

  const toggleDay = (day: string) => {
    setExpandedDays({
      ...expandedDays,
      [day]: !expandedDays[day],
    });
    if (schedule[day].length === 0) {
      addTimeSlot(day);
    }
  };

  const addTimeSlot = (day: string) => {
    if (schedule[day].length < Length.length5) {
      setSchedule({
        ...schedule,
        [day]: [...schedule[day], { startTime: null, endTime: null }],
      });
    }
  };

  const removeTimeSlot = (day: string, index: number) => {
    const updatedSlots = [...schedule[day]];
    updatedSlots.splice(index, 1);

    setSchedule({
      ...schedule,
      [day]: updatedSlots,
    });
    if (updatedSlots?.length === 0) {
      toggleDay(day);
    }
  };

  const updateTimeSlot = (
    day: string,
    index: number,
    field: 'startTime' | 'endTime',
    value: string,
  ) => {
    const updatedSlots = [...schedule[day]];
    updatedSlots[index] = { ...updatedSlots[index], [field]: value };

    if (
      field === 'startTime' &&
      updatedSlots[index].endTime &&
      !isTimeGreater(updatedSlots[index].endTime, value)
    ) {
      ShowGlobalToast(
        'Labels.addCourt.warningStartTime',
        ToastEnumType.warning,
        Timeout.timeout3Sec,
      );
      return;
    }

    if (
      field === 'endTime' &&
      updatedSlots[index].startTime &&
      !isTimeGreater(value, updatedSlots[index].startTime)
    ) {
      ShowGlobalToast(
        'Labels.addCourt.warningEndTime',
        ToastEnumType.warning,
        Timeout.timeout3Sec,
      );
      return;
    }

    for (let i = 0; i < updatedSlots.length; i++) {
      if (i !== index && updatedSlots[i].startTime && updatedSlots[i].endTime) {
        if (
          field === 'startTime' &&
          (value === updatedSlots[i].startTime ||
            value === updatedSlots[i].endTime)
        ) {
          ShowGlobalToast(
            'Labels.addCourt.warningUsedTimeSlot',
            ToastEnumType.warning,
            Timeout.timeout3Sec,
          );
          return;
        }
        if (
          field === 'endTime' &&
          (value === updatedSlots[i].startTime ||
            value === updatedSlots[i].endTime)
        ) {
          ShowGlobalToast(
            'Labels.addCourt.warningUsedTimeSlot',
            ToastEnumType.warning,
            Timeout.timeout3Sec,
          );
          return;
        }
      }
    }

    setSchedule({
      ...schedule,
      [day]: updatedSlots,
    });
  };

  const saveSchedule = async () => {
    if (!isFormValid) {
      ShowGlobalToast(
        'Labels.addCourt.warningFormSubmit',
        ToastEnumType.warning,
        Timeout.timeout3Sec,
      );
      return;
    }
    try {
      const apiPayload = transformScheduleToApiPayload(schedule);
      const resp = await updateCourtDetails({
        ...apiPayload,
        location_id: courtId,
        update_location_availabilities: true,
      });
      if (resp) {
        ShowGlobalToast(
          'Labels.addCourt.scheduleSuccess',
          ToastEnumType.success,
          Timeout.timeout3Sec,
        );
        handleResetSchedule();
        goBack();
      }
    } catch (error) {}
  };

  return (
    <CommonSafeAreaView>
      {(loading || isLoading) && (
        <ActivityIndicatorComponent visible={loading || isLoading} />
      )}
      <View style={styles.header}>
        <Text
          style={styles.headerTitle}
          content={
            isEdit
              ? 'Labels.exploreScreen.editCourtSchedule'
              : 'Labels.exploreScreen.createSchedule'
          }
        />
        <TouchableOpacity onPress={() => goBack()}>
          <CloseGray />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.expandedView}>
          <Text
            content={'Labels.setStatus.Select_Days_Times'}
            style={styles.expandedTitle}
          />
          <Text
            content={'Labels.addCourt.selectDayAndTime'}
            style={styles.expandedSubtitle}
          />
          {daysOfWeek?.map(day => (
            <View key={day} style={styles.dayContainer}>
              <TouchableOpacity
                style={styles.dayHeader}
                onPress={() => toggleDay(day)}>
                <Text content={day} style={styles.dayText}></Text>
                {!expandedDays[day] && (
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={e => {
                      e.stopPropagation();
                      toggleDay(day);
                      if (schedule[day].length === 0) {
                        addTimeSlot(day);
                      }
                    }}>
                    <PlusWhite color={theme.colors.text} />
                    <Text
                      content={'Labels.availability.Add_Availability'}
                      style={styles.addButtonText}
                    />
                  </TouchableOpacity>
                )}
                {expandedDays[day] && schedule[day].length < Length.length5 && (
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={e => {
                      e.stopPropagation();
                      addTimeSlot(day);
                    }}>
                    <PlusWhite color={theme.colors.text} />
                    <Text
                      content={'Labels.availability.Add_Availability'}
                      style={styles.addButtonText}
                    />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>

              {expandedDays[day] && (
                <View style={styles.timeSlots}>
                  {schedule[day].map((slot, index) => (
                    <View key={index} style={styles.timeSlotRow}>
                      <View style={styles.timeInputGroup}>
                        <Text
                          content={'Labels.availability.Start_Time'}
                          style={styles.timeLabel}
                        />
                        <TimePicker
                          setSelectedTime={value =>
                            updateTimeSlot(day, index, 'startTime', value)
                          }
                          selectedTime={slot.startTime}
                        />
                      </View>

                      <View style={styles.timeInputGroup}>
                        <Text
                          content={'Labels.availability.End_Time'}
                          style={styles.timeLabel}
                        />
                        <TimePicker
                          setSelectedTime={value =>
                            updateTimeSlot(day, index, 'endTime', value)
                          }
                          selectedTime={slot.endTime}
                        />
                      </View>

                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => removeTimeSlot(day, index)}>
                        <DeleteWithCrossIcon
                          width={Width.width24}
                          height={Height.height24}
                          pathFill={theme.colors.primary}
                        />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <OnboardingFooter
          backTitle={'Buttons.CANCEL'}
          nextTitle={'Buttons.SAVE'}
          role={isFormValid ? ButtonRole.primary : ButtonRole.default}
          onBackPress={() => goBack()}
          onNextPress={saveSchedule}
          isNextDisable={!isFormValid}
          coverFullWidth
          style={{ paddingHorizontal: 20, paddingBottom: 0 }}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default CourtSchedule;
