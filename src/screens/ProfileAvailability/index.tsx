import CommonSafeAreaView from '@components/CommonSafeareaView';
import { AvailabilityProps } from '@types/common';
import { useSaveAvailableTime } from './hooks/useSaveAvailableTime';
import { useGetAvailableTime } from './hooks/useGetAvailableTime';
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
import { commonStyles } from '@styles/globalStyles';
import { ButtonRole, Spacing, Timeout, ToastEnumType } from '@constants/common';
import TrashIcon from '@assets/images/trashIcon';
import TimePicker from '@screens/AddNewCourt/TimePicker';
import OnboardingFooter from '@components/Footer/Onboarding';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { PROFILE_AVAILABILITY } from '@constants/screens';
import { convert12HourFormat, convertTo24HourFormat } from '@utils/commonUtils';
import { ShowGlobalToast } from '@utils/toastProvider';

const ProfileAvailability = ({
  fromAddAvailability,
  handleClose,
  route,
}: AvailabilityProps) => {
  const {
    saveAvailability,
    data,
    loading: saveLoading,
  } = useSaveAvailableTime();
  const { availableData, getData, loading } = useGetAvailableTime();
  const [isFormValid, setIsFormValid] = useState<boolean>(true);
  const [isRemoved, setIsRemoved] = useState<boolean>(false);

  const userProps = useUserTrackingProps();

  const [days, setDays] = useState(Days);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  useEffect(() => {
    getData();
  }, [data]);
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
  const formatAMPM = (time: string) =>
    time.slice(0, -2) + time.slice(-2).toUpperCase();

  const updateTimeSlot = (
    day: string,
    index: number,
    field: 'startTime' | 'endTime',
    value: string,
  ) => {
    const val = formatAMPM(value);
    const updatedDays = days.map(dayItem => {
      if (dayItem.day === day) {
        const updatedAvailableTimes = [...dayItem.availableTimes];

        // If time slot exists, update its field
        if (updatedAvailableTimes[index]) {
          updatedAvailableTimes[index] = {
            ...updatedAvailableTimes[index],
            time_from:
              field === 'startTime'
                ? val
                : (updatedAvailableTimes[index].time_from ?? ''),
            time_to:
              field === 'endTime'
                ? val
                : (updatedAvailableTimes[index].time_to ?? ''),
          };
        } else {
          // If not exists, create new slot with partial info
          updatedAvailableTimes[index] = {
            time_from: field === 'startTime' ? val : '',
            time_to: field === 'endTime' ? val : '',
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
    setIsRemoved(true);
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
    setDays(updatedDays);
  };
  const handleNextPress = () => {
    const formattedAvailability: any[] = [];

    days.forEach(dayItem => {
      dayItem.availableTimes.forEach(time => {
        if (time.time_from && time.time_to) {
          formattedAvailability.push({
            dow: dayItem.day,
            time_from: `${convertTo24HourFormat(time.time_from)}:00`,
            time_to: `${convertTo24HourFormat(time.time_to)}:00`,
          });
        }
      });
    });

    // ✅ Case 1: No slots at all → allow API call with empty []
    if (formattedAvailability.length === 0) {
      saveAvailability([]);
      return;
    }

    // ✅ Case 2: Slots exist but invalid → show warning
    if (!isFormValid) {
      ShowGlobalToast(
        'Labels.addCourt.warningFormSubmit',
        ToastEnumType.warning,
        Timeout.timeout3Sec,
      );
      return;
    }

    // ✅ Case 3: Valid slots → save normally
    saveAvailability(formattedAvailability);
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

        {item.availableTimes.map((time, indexx) => (
          <View>
            <View style={styles.divider} />
            <View style={styles.cardView}>
              <View style={styles.viewStyle}>
                <Text
                  style={[styles.dayTxt, globalStyles.marginBottom8]}
                  content="Labels.availability.Start_Time"
                />
                <TimePicker
                  setSelectedTime={value =>
                    updateTimeSlot(item.day, indexx, 'startTime', value)
                  }
                  isShowCloseIcon={false}
                  selectedTime={time?.time_from}
                />
              </View>
              <View style={styles.viewStyle}>
                <Text
                  style={[styles.dayTxt, globalStyles.marginBottom8]}
                  content="Labels.availability.End_Time"
                />
                <TimePicker
                  setSelectedTime={value =>
                    updateTimeSlot(item.day, indexx, 'endTime', value)
                  }
                  isShowCloseIcon={false}
                  selectedTime={time?.time_to}
                />
              </View>
              <TouchableOpacity
                onPress={() => removeTimeSlot(item?.day, indexx, time)}
                style={styles.trashStyle}>
                <TrashIcon color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </Card>
    );
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent
        withModal={false}
        visible={loading || saveLoading}
        style={styles.absoluteModalContainer}
      />

      <TouchableOpacity onPress={goBack} style={styles.crossIconStyle}>
        <CrossIcon color={theme.colors.textActive} />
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
          style={{ marginBottom: Spacing.spacing70 }}
          renderItem={({ item, index }) => (
            <RenderDays item={item} index={index} />
          )}
        />
        <View style={styles.bottomSpace}>
          <OnboardingFooter
            role={
              isFormValid || isRemoved ? ButtonRole.primary : ButtonRole.default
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
              handleNextPress();
            }}
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.SAVE'}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};
export default ProfileAvailability;
