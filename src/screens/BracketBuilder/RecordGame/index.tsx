/* eslint-disable complexity */
import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import TimePicker from '@react-native-community/datetimepicker';
import { t } from 'i18next';
import moment from 'moment';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Percentages,
  PickerDisplayEnum,
  PickerModeEnum,
  Spacing,
  Timeout,
  TimePickerButtonEnum,
} from '@constants/common';
import Input from '@components/TextInput';
import {
  CalendarYellow,
  ClockWithBackgroundIcon,
  CrossIcon,
  LimeGreenCrossIcon,
  LocBlack,
  ProfileEdit,
} from '@assets/images';
import Button from '@components/Button';
import { goBack, navigate } from '@utils/navUtils';
import CustomBottomSheet from '@components/CustomBottomSheet';
import AddCourt from '@screens/SetStatus/AddCourt';
import { CourtTypeProps } from '@screens/SetStatus/AddCourt/Types/types';
import * as screens from '@constants/screens';
import {
  CalendarGameType,
  CalenderMode,
  Status,
  TypeOfKeyEnum,
} from '@enums/ENUM';
import { EditableRowPropTypes } from '../types';
import { RootStackParamList } from '../../../types/navigationTypes';
import ToggleOptions from '../components/ToggleOption';
import { createRecordGameStyles } from './styles';
import CalendarDateSelectModal from '@components/CalendarModal';
import { get } from 'lodash';
import { useRecordGames } from '@redux/hooks/useRecordGames';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { isAndroid, isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

type RecordGameRouteProps = RouteProp<RootStackParamList, 'RecordGame'>;

const EditableRowWithIcon = ({
  label,
  value,
  iconComponent,
  onPress,
}: EditableRowPropTypes) => {
  const { theme } = useTheme();
  const styles = createRecordGameStyles(theme);
  return (
    <>
      {label && (
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.workSansMedium}
          lineHeight={Spacing.large3}
          content={label}
          style={styles.enterTheDetailsText}
        />
      )}
      <TouchableOpacity activeOpacity={Opacity.opacity7} onPress={onPress}>
        <View style={styles.addLocationWrapper}>
          {iconComponent}
          <View style={styles.valueTextWrapper}>
            <Text
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
              content={value}
              lineHeight={Spacing.large3}
            />
          </View>
          <View style={styles.profileEdit}>
            <ProfileEdit
              color={theme.colors.background}
              size={IconSize.large4}
            />
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};

const RecordGame = () => {
  const route = useRoute<RecordGameRouteProps>();
  const { titleName, gameFormatId } = route.params || {};
  const { dispatch, postRecordGame } = useRecordGames();
  const [eventName, setEventName] = useState<string>(
    moment().format(DateFormat.MMM_DD_YYYY),
  );
  const formatId = useSelector(
    (state: RootState) => state.reducer.gameRequestSlice.gameFormatId,
  );
  const gameTitleName = useSelector(
    (state: RootState) => state.reducer.gameRequestSlice.gameTitleName,
  );

  const gameFormat = gameFormatId || formatId;
  const gameTitle = titleName || gameTitleName || '';

  const [location, setLocation] = useState<CourtTypeProps>();
  const [countInDupr, setCountInDupr] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [showTimePicker, setShowTimePicker] = useState<boolean>(false);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [time, setTime] = useState<string | number>('Labels.brackets.now');
  const [date, setDate] = useState<string | number>('Labels.brackets.now');
  const { theme } = useTheme();
  const styles = createRecordGameStyles(theme);

  const maxDate = moment().format(DateFormat.YYYY_MM_DD);
  const minDate = moment()
    .subtract(CountInt.count1, CalendarGameType.MONTH)
    .format(DateFormat.YYYY_MM_DD);

  const isDisabled = !eventName;

  const convertTimeToUtc = (time: string) => moment(time).utc().format();

  const _handleContinueButton = React.useCallback(() => {
    const currentDate = moment().format(DateFormat.YYYY_MM_DD);
    const currentTime = moment().format(DateFormat.HH_mm_ss);
    const newDate = moment(date).format(DateFormat.YYYY_MM_DD);
    const newTime = moment(time).format(DateFormat.HH_mm_ss);
    const dateAndTime =
      typeof date === TypeOfKeyEnum.string &&
      typeof time === TypeOfKeyEnum.string
        ? convertTimeToUtc(`${currentDate} ${currentTime}`)
        : typeof date === TypeOfKeyEnum.number &&
            typeof time === TypeOfKeyEnum.number
          ? convertTimeToUtc(`${newDate} ${newTime}`)
          : typeof date === TypeOfKeyEnum.number &&
              typeof time === TypeOfKeyEnum.string
            ? convertTimeToUtc(`${newDate} ${currentTime}`)
            : date === TypeOfKeyEnum.string &&
                typeof time === TypeOfKeyEnum.number
              ? convertTimeToUtc(`${currentDate} ${newTime}`)
              : convertTimeToUtc(`${currentDate} ${currentTime}`);

    const courtLocation = get(location, 'location_id', '');
    const courtName = get(location, 'court_name', '');

    let recordGameParams = {
      title: eventName,
      date_time: dateAndTime,
      system_location_id: String(courtLocation),
      set_private: true,
      count_in_dupr_ratings: countInDupr,
      format_id: gameFormat,
      score_format_id: CountInt.count2,
      location_description: courtName,
    };
    try {
      setLoading(true);
      dispatch(postRecordGame(recordGameParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            navigate(screens.RECORD_YOUR_GAMES, {
              recordGameType: gameTitle,
              routeFrom: screens.RECORD_GAME_SCREEN,
              recordGameId: res.payload?.results?.uuid,
              isOrganizer: true,
            });
          }
        })
        .finally(() => setLoading(false));
    } catch (error) {
      setLoading(false);
    }
  }, [eventName, location, countInDupr, date, time, dispatch]);

  return (
    <CommonSafeAreaView>
      {loading && <ActivityIndicatorComponent visible={loading} />}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text
            fontSize={FontSizes.fontLarge2}
            fontFamily={Fonts.workSansSemiBold}
            content="Labels.brackets.recordGame"
            additionalText={gameTitle}
            style={styles.playNowText}
            lineHeight={Spacing.xLarge3}
          />
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.interRegular}
            content="Labels.brackets.recordGameDescription"
            lineHeight={Spacing.large3}
          />
          <Input
            parentStyle={styles.eventNameInput}
            containerStyle={styles.eventInputStyle}
            label="Labels.scramble.eventName"
            value={eventName}
            onChangeText={setEventName}
            numberOfLines={CountInt.count2}
            inputStyle={styles.eventNameInputStyle}
            multiline
            rightImageComponent={
              eventName.length > CountInt.count0 ? (
                <LimeGreenCrossIcon color={theme.colors.iconColor} />
              ) : null
            }
            handleOnPress={() => setEventName('')}
          />
          <EditableRowWithIcon
            iconComponent={
              <View style={styles.calendarIconBg}>
                <CalendarYellow pathFill={Color.white} />
              </View>
            }
            value={
              typeof date === TypeOfKeyEnum.number
                ? moment(date).format(DateFormat.MMM_DD_YYYY)
                : date
            }
            label="Labels.brackets.DateAndTime"
            onPress={() => setShowDatePicker(true)}
          />
          <EditableRowWithIcon
            iconComponent={
              <ClockWithBackgroundIcon
                pathFill={Color.white}
                reactFill={Color.lightGray}
              />
            }
            value={
              typeof time === TypeOfKeyEnum.number
                ? moment(time).format(DateFormat.HH_MM_A)
                : time
            }
            label=""
            onPress={() => setShowTimePicker(true)}
          />
          <EditableRowWithIcon
            iconComponent={
              <LocBlack
                fill={Color.lightGray}
                color={Color.white}
                height={Spacing.xLarge3}
                width={Spacing.xLarge3}
              />
            }
            value={
              location
                ? location.court_name?.trim()
                : 'Labels.brackets.addLocation'
            }
            label="Labels.brackets.location"
            onPress={() => setShowLocations(true)}
          />
          <View style={styles.toggleOptionWrapper}>
            <ToggleOptions
              title="Labels.scramble.countDuprRating"
              isToggled={countInDupr}
              onChangeToggle={setCountInDupr}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.buttonWrapper}>
        <Button
          role={ButtonRole.transparentContainerYellow}
          width={Percentages.percent45}
          onPress={goBack}
          title="Buttons.CANCEL"
        />
        <Button
          role={isDisabled ? ButtonRole.default : ButtonRole.primary}
          width={Percentages.percent45}
          onPress={_handleContinueButton}
          title="Buttons.CONTINUE"
          disabled={isDisabled}
        />
      </View>
      <CustomBottomSheet
        showBlurBackground
        containerStyle={styles.locationBottomSheet}
        onClose={() => setShowLocations(false)}
        visible={showLocations}>
        <View style={styles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            lineHeight={Spacing.large3}
            content={'Labels.brackets.selectLocation'}
          />
          <TouchableOpacity
            style={styles.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowLocations(false)}>
            <CrossIcon color={theme.colors.contactListText} />
          </TouchableOpacity>
        </View>
        <View style={styles.locationListContainer}>
          <AddCourt
            handleClose={() => setShowLocations(false)}
            onSaveCourts={() => {}}
            singleSelectCourt={val => {
              setLocation(val);
              setShowLocations(false);
            }}
            selectedLocation={[location]}
            routeFromName={screens.RECORD_GAME_SCREEN}
          />
        </View>
      </CustomBottomSheet>
      <CalendarDateSelectModal
        onPressClose={() => setShowDatePicker(false)}
        isVisible={showDatePicker}
        initialDate={moment().toString()}
        isTimeSelect={false}
        onDayPress={val => {
          setDate(val.timestamp);
          setShowDatePicker(false);
        }}
        minDate={minDate}
        maxDate={maxDate}
      />
      {isiOS && (
        <CalendarDateSelectModal
          onPressClose={() => setShowTimePicker(false)}
          isVisible={showTimePicker}
          initialDate={moment().toString()}
          isTimeSelect
          selectedTime={val => {
            setTime(val);
          }}
          mode={CalenderMode.TIME}
          timeValue={
            typeof time === TypeOfKeyEnum.number
              ? moment(time).toDate()
              : moment().toDate()
          }
        />
      )}
      {isAndroid && showTimePicker && (
        <TimePicker
          mode={PickerModeEnum.time}
          onChange={val => {
            if (val?.type === TimePickerButtonEnum.dismissed) {
              setTimeout(() => {
                setShowTimePicker(false);
              }, Timeout.timeout200);
            }
            if (val?.type === TimePickerButtonEnum.set) {
              setTime(val.nativeEvent.timestamp);
              setShowTimePicker(false);
            }
          }}
          value={
            typeof time === TypeOfKeyEnum.number
              ? moment(time).toDate()
              : moment().toDate()
          }
          display={PickerDisplayEnum.clock}
          positiveButton={{
            label: t('Buttons.CONFIRM'),
          }}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default RecordGame;
