import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { DateData } from 'react-native-calendars';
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
  Spacing,
} from '@constants/common';
import Input from '@components/TextInput';
import {
  ClockWithBackgroundIcon,
  CrossIcon,
  LocBlack,
  ProfileEdit,
} from '@assets/images';
import Button from '@components/Button';
import { goBack, navigate } from '@utils/navUtils';
import CustomBottomSheet from '@components/CustomBottomSheet';
import AddCourt from '@screens/SetStatus/AddCourt';
import { CourtTypeProps } from '@screens/SetStatus/AddCourt/Types/types';
import { formatDate } from '@utils/commonUtils';
import * as screens from '@constants/screens';
import CalendarDateSelectModal from '@components/CalendarModal';
import { BracketBuilderEnum, CalendarGameType } from '@enums/ENUM';
import { EditableRowPropTypes } from '../types';
import { bracketBuilderStyles, createAndPlayStyles } from '../styles';
import { RootStackParamList } from '../../../types/navigationTypes';
import ToggleOptions from '../components/ToggleOption';

type RecordGameRouteProps = RouteProp<RootStackParamList, 'RecordGame'>;

const RecordGame = () => {
  const route = useRoute<RecordGameRouteProps>();
  const [eventName, setEventName] = useState<string>(
    moment().format(DateFormat.MMM_DD_YYYY),
  );
  const [location, setLocation] = useState<CourtTypeProps>();
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [countInDupr, setCountInDupr] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [dateAndTime, setDateAndTime] = useState<string>('Labels.brackets.now');

  const EditableRowWithIcon = ({
    label,
    value,
    iconComponent,
    onPress,
  }: EditableRowPropTypes) => {
    return (
      <>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.workSansMedium}
          content={label}
          style={createAndPlayStyles.enterTheDetailsText}
        />
        <TouchableOpacity activeOpacity={Opacity.opacity7} onPress={onPress}>
          <View style={createAndPlayStyles.addLocationWrapper}>
            {iconComponent}
            <View style={createAndPlayStyles.valueTextWrapper}>
              <Text
                color={Color.lightGrey}
                fontSize={FontSizes.fontMedium3}
                content={value}
              />
            </View>
            <View style={createAndPlayStyles.profileEdit}>
              <ProfileEdit size={IconSize.large4} />
            </View>
          </View>
        </TouchableOpacity>
      </>
    );
  };

  const maxDate = moment()
    .add(CountInt.count1, CalendarGameType.MONTH)
    .valueOf();
  const minDate = moment().valueOf();

  const isDisabled = !eventName || !location;

  const _handleContinueButton = React.useCallback(() => {
    let playNowParamas = {
      event_name: eventName,
      date_time:
        dateAndTime !== BracketBuilderEnum.NOW
          ? dateAndTime
          : moment().format(DateFormat.MMM_DD_YYYY),
      court_location: location?.court_name,
      is_private: isPrivate,
      count_dupr_ratings: countInDupr,
    };
    navigate(screens.RECORD_YOUR_GAMES, {
      recordGameType: route?.params?.titleName,
    });
  }, [eventName, location, isPrivate, countInDupr, dateAndTime]);

  return (
    <CommonSafeAreaView style={createAndPlayStyles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={createAndPlayStyles.container}>
          <Text
            fontSize={FontSizes.fontLarge6}
            fontFamily={Fonts.workSansMedium}
            content="Labels.brackets.recordGame"
            additionalText={route?.params?.titleName}
            style={createAndPlayStyles.playNowText}
          />
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            content="Labels.brackets.recordGameDescription"
            style={createAndPlayStyles.enterTheDetailsText}
          />
          <Input
            parentStyle={createAndPlayStyles.eventNameInput}
            containerStyle={createAndPlayStyles.eventInputStyle}
            label="Labels.scramble.eventName"
            value={eventName}
            onChangeText={setEventName}
          />
          <EditableRowWithIcon
            iconComponent={<ClockWithBackgroundIcon />}
            value={dateAndTime}
            label="Labels.brackets.DateAndTime"
            onPress={() => setShowDatePicker(true)}
          />
          <EditableRowWithIcon
            iconComponent={
              <LocBlack
                fill={Color.lightGrey}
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
          <View style={createAndPlayStyles.toggleOptionWrapper}>
            <ToggleOptions
              title="Labels.scramble.setPrivate"
              isToggled={isPrivate}
              onChangeToggle={setIsPrivate}
            />
            <ToggleOptions
              title="Labels.scramble.countDuprRating"
              isToggled={countInDupr}
              onChangeToggle={setCountInDupr}
            />
          </View>
        </View>
      </ScrollView>
      <View style={createAndPlayStyles.buttonWrapper}>
        <Button
          role={ButtonRole.transparentContainerYellow}
          width={Percentages.percent45}
          onPress={goBack}
          color={Color.white}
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
        containerStyle={createAndPlayStyles.locationBottomSheet}
        onClose={() => setShowLocations(false)}
        visible={showLocations}>
        <View style={bracketBuilderStyles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
            content={'Labels.brackets.selectLocation'}
          />
          <TouchableOpacity
            style={bracketBuilderStyles.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowLocations(false)}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
        <View style={createAndPlayStyles.locationListContainer}>
          <AddCourt
            handleClose={() => setShowLocations(false)}
            onSaveCourts={() => {}}
            singleSelectCourt={val => {
              setLocation(val);
              setShowLocations(false);
            }}
            selectedLocation={[location]}
          />
        </View>
      </CustomBottomSheet>
      <CalendarDateSelectModal
        onPressClose={() => setShowDatePicker(false)}
        isVisible={showDatePicker}
        minDate={minDate}
        maxDate={maxDate}
        initialDate={moment().toString()}
        onDayPress={(day: DateData) => {
          setSelectedDate(day);
        }}
        markedDates={{
          [selectedDate?.dateString]: {
            selected: true,
            disableTouchEvent: true,
          },
        }}
        isTimeSelect
        selectedTime={val =>
          setDateAndTime(moment(val).format(DateFormat.MMM_DD_YYY_h_MM_A))
        }
      />
    </CommonSafeAreaView>
  );
};

export default RecordGame;
