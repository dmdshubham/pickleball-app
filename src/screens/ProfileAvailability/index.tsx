import CommonSafeAreaView from '@components/CommonSafeareaView';
import { AvailabilityProps } from '@types/common';
import { useSaveAvailableTime } from './hooks/useSaveAvailableTime';
import { useGetAvailableTime } from './hooks/useGetAvailableTime';
import { useDeleteAvailableTime } from './hooks/useDeleteAvailableTime';
import { useEffect, useState } from 'react';
import { Days } from '../../data/days';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack } from '@utils/navUtils';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { CrossIcon } from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { t } from 'i18next';
import globalStyles from '@styles/globalStyles';
import { ButtonRole, Color, Timeout, ToastEnumType } from '@constants/common';
import TrashIcon from '@assets/images/trashIcon';
import TimeComponent from '@components/TimeComponent';
import TimePicker from '@screens/AddNewCourt/TimePicker';
import OnboardingFooter from '@components/Footer/Onboarding';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { PROFILE_AVAILABILITY } from '@constants/screens';
import {
  convert12HourFormat,
  convertSingleTimeTo12HourFormat,
  convertTo24HourFormat,
} from '@utils/commonUtils';
import { ShowGlobalToast } from '@utils/toastProvider';

const ProfileAvailability = ({
  fromAddAvailability,
  handleClose,
  route,
}: AvailabilityProps) => {
  const { saveAvailability, data } = useSaveAvailableTime();
  const { deleteAvailability, deleteData } = useDeleteAvailableTime();
  const { availableData, getData, loading } = useGetAvailableTime();
  const [isFormValid, setIsFormValid] = useState<boolean>(false);

  const userProps = useUserTrackingProps();

  const [days, setDays] = useState(Days);
  const { theme } = useTheme();

  const styles = createStyles(theme);
  useEffect(() => {
    getData();
  }, [deleteData]);
  useEffect(() => {
    if (availableData) {
      const updatedDays = days.map(dayItem => {
        const availableTimesForDay = availableData
          .filter(data => data.dow === dayItem.day)
          .map(data => ({
            id: data.id,
            time_from: convert12HourFormat(data.time_from),
            time_to: convert12HourFormat(data.time_to),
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
  const updateTimeSlot = (
    day: string,
    index: number,
    field: 'startTime' | 'endTime',
    value: string,
  ) => {
    const updatedDays = days.map(dayItem => {
      if (dayItem.day === day) {
        const updatedAvailableTimes = [...dayItem.availableTimes];

        // If time slot exists, update its field
        if (updatedAvailableTimes[index]) {
          updatedAvailableTimes[index] = {
            ...updatedAvailableTimes[index],
            time_from:
              field === 'startTime'
                ? value
                : (updatedAvailableTimes[index].time_from ?? ''),
            time_to:
              field === 'endTime'
                ? value
                : (updatedAvailableTimes[index].time_to ?? ''),
          };
        } else {
          // If not exists, create new slot with partial info
          updatedAvailableTimes[index] = {
            time_from: field === 'startTime' ? value : '',
            time_to: field === 'endTime' ? value : '',
          };
        }

        return {
          ...dayItem,
          availableTimes: updatedAvailableTimes,
        };
      }
      return dayItem;
    });

    setDays(updatedDays);
  };

  const isValidTime = (time: string | null): boolean => {
    return time !== null && time !== '';
  };

  const isTimeGreater = (time1: string, time2: string): boolean => {
    const t1 = convertTo24HourFormat(time1);
    const t2 = convertTo24HourFormat(time2);
    return t1 > t2;
  };

  useEffect(() => {
    validateForm();
  }, [days]);

  const validateForm = () => {
    let hasValidTimeSlot = false;
    let isValid = true;

    days.forEach(day => {
      const timeSlots = day.availableTimes;

      for (let i = 0; i < timeSlots.length; i++) {
        const currentSlot = timeSlots[i];
        const time_from = currentSlot?.time_from || null;
        const time_to = currentSlot?.time_to || null;

        if (isValidTime(time_from) && isValidTime(time_to)) {
          hasValidTimeSlot = true;

          if (!isTimeGreater(time_to, time_from)) {
            isValid = false;
          }

          for (let j = i + 1; j < timeSlots.length; j++) {
            const compareSlot = timeSlots[j];
            if (compareSlot) {
              const isDuplicate =
                time_from === compareSlot.time_from &&
                time_to === compareSlot.time_to;

              const isOverlap =
                time_from < compareSlot.time_to &&
                time_to > compareSlot.time_from;

              if (isDuplicate || isOverlap) {
                isValid = false;
              }
            }
          }
        }
      }
    });
    setIsFormValid(hasValidTimeSlot && isValid);

    return hasValidTimeSlot && isValid;
  };

  const addTimeSlot = (day: string, index: number) => {
    const updatedDays = days.map((item, i) => {
      if (i === index && item.day === day) {
        return {
          ...item,
          availableTimes: [
            ...item.availableTimes,
            { time_from: null, time_to: null },
          ],
        };
      }
      return item;
    });
    setDays(updatedDays);
  };

  const removeTimeSlot = (day: string, slotIndex: number, time) => {
    const updatedDays = days.map(item => {
      if (item.day === day) {
        return {
          ...item,
          availableTimes: item.availableTimes.filter(
            (_, index) => index !== slotIndex,
          ),
        };
      }
      return item;
    });
    const params = {
      id: time?.id,
    };
    deleteAvailability(params);
    setDays(updatedDays);
  };
  const handleNextPress = () => {
    if (!isFormValid) {
      ShowGlobalToast(
        'Labels.addCourt.warningFormSubmit',
        ToastEnumType.warning,
        Timeout.timeout3Sec,
      );
      return;
    } else {
      days.map(item => {
        if (item.availableTimes.length > 0) {
          item.availableTimes.map(time => {
            const params = {
              dow: item.day,
              time_from: `${convertTo24HourFormat(time.time_from)}:00`,
              time_to: `${convertTo24HourFormat(time.time_to)}:00`,
            };
            saveAvailability(params);
          });
        }
      });
    }
  };

  const RenderDays = ({ item, index }) => {
    return (
      <Card cardStyle={styles.cardStyle}>
        <View style={styles.cardView}>
          <Text style={styles.dayTxt} content={item?.day} />
          <Text
            onPress={() => addTimeSlot(item?.day, index)}
            style={styles.addTimeTxt}
            content={'+ ' + t('Labels.availability.Add_Availability')}
          />
        </View>

        {item.availableTimes.map(time => (
          <View>
            <View style={styles.divider} />
            <View style={styles.cardView}>
              <View style={{ width: '40%', marginTop: 12 }}>
                <Text
                  style={[styles.dayTxt, globalStyles.marginBottom8]}
                  content="Labels.availability.Start_Time"
                />
                <TimePicker
                  setSelectedTime={value =>
                    updateTimeSlot(item.day, index, 'startTime', value)
                  }
                  selectedTime={time?.time_from}
                />
              </View>
              <View style={{ width: '40%', marginTop: 12 }}>
                <Text
                  style={[styles.dayTxt, globalStyles.marginBottom8]}
                  content="Labels.availability.End_Time"
                />
                <TimePicker
                  setSelectedTime={value =>
                    updateTimeSlot(item.day, index, 'endTime', value)
                  }
                  selectedTime={time?.time_to}
                />
              </View>
              <TouchableOpacity
                onPress={() => removeTimeSlot(item?.day, index, time)}
                style={{ alignSelf: 'center', top: 15 }}>
                <TrashIcon />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </Card>
    );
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
      <View style={[globalStyles.backgroundColorJetBlack, globalStyles.flex1]}>
        <Text
          style={styles.selectTimeHeading}
          content={'Labels.setStatus.Select_Days_Times'}
        />

        <Text
          style={styles.selectTimeSubHeading}
          content={'Labels.setStatus.Select_Days_Times_Avaliable'}
        />

        <FlatList
          data={days}
          renderItem={({ item, index }) => (
            <RenderDays item={item} index={index} />
          )}
        />
        <OnboardingFooter
          role={isFormValid ? ButtonRole.primary : ButtonRole.default}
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
            handleNextPress();
          }}
          isNextDisable={!isFormValid}
          backTitle={'Buttons.CANCEL'}
          nextTitle={'Buttons.SAVE'}
        />
      </View>
    </CommonSafeAreaView>
  );
};
export default ProfileAvailability;
