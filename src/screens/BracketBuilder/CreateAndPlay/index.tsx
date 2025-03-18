import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import moment from 'moment';
import { DateData } from 'react-native-calendars';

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
import * as screens from '@constants/screens';
import Input from '@components/TextInput';
import CustomDropDown from '@components/CustomeDropDown';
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
import CalendarDateSelectModal from '@components/CalendarModal';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  CalendarGameType,
} from '@enums/ENUM';

import { bracketBuilderStyles, createAndPlayStyles } from '../styles';
import { EditableRowPropTypes } from '../types';
import { bracketTypeData, gameId } from '../../../data/DummyDataList';
import { RootStackParamList } from '../../../types/navigationTypes';
import ToggleOptions from '../components/ToggleOption';
import { t } from 'i18next';

type CreateAndPlayRouteProps = RouteProp<RootStackParamList, 'CreateAndPlay'>;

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
      <TouchableOpacity
        onPress={onPress}
        style={createAndPlayStyles.addLocationWrapper}>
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
      </TouchableOpacity>
    </>
  );
};

const CreateAndPlay = () => {
  const route = useRoute<CreateAndPlayRouteProps>();
  const [eventName, setEventName] = useState<string>(
    moment().format(DateFormat.MMM_DD_YYYY),
  );
  const [bracketType, setBracketType] = useState<string>('');
  const [dateTime, setDateTime] = useState<string>('');
  const [location, setLocation] = useState<CourtTypeProps>();
  const [playOff, setPlayOff] = useState<boolean>(false);
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [countInDupr, setCountInDupr] = useState<boolean>(false);
  const [allowEnterScore, setAllowEnterScore] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [dateAndTime, setDateAndTime] = useState<string>('Labels.brackets.now');

  const maxDate = moment()
    .add(CountInt.count1, CalendarGameType.MONTH)
    .valueOf();
  const minDate = moment().valueOf();

  const isDisabled =
    !eventName || route?.params?.titleName === BracketFormatEnum.ROUND_ROBIN
      ? !bracketType
      : false;

  const _handleContinueButton = React.useCallback(() => {
    let playNowParams = {
      event_name: eventName,
      bracket_type: bracketType,
      date_time:
        dateAndTime !== BracketBuilderEnum.NOW
          ? dateAndTime
          : moment().format(DateFormat.MMM_DD_YYYY),
      court_location: location?.court_name,
      is_play_off: playOff,
      is_private: isPrivate,
      count_dupr_ratings: countInDupr,
    };
    //navigate(screens.BRACKET_GAME_DETAILS); TODO : uncomment it once we get the dynamic data from api
    navigate(screens.PICKUP_CREATED_GAMES, {
      gameId: gameId,
      isGameAccepted: true,
      isOrganiser: true,
      gameFormatId: CountInt.count2, // TODO : static round robin ID for now
    });
  }, [
    eventName,
    bracketType,
    location,
    playOff,
    isPrivate,
    countInDupr,
    dateTime,
  ]);
  return (
    <CommonSafeAreaView style={createAndPlayStyles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={createAndPlayStyles.container}>
          <Text
            fontSize={FontSizes.fontLarge6}
            fontFamily={Fonts.workSansMedium}
            content={route?.params?.titleName}
            style={createAndPlayStyles.playNowText}
          />
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            content="Labels.scramble.scrambleInfoDesc"
            style={createAndPlayStyles.enterTheDetailsText}
          />
          <Input
            parentStyle={createAndPlayStyles.eventNameInput}
            containerStyle={createAndPlayStyles.eventInputStyle}
            label="Labels.scramble.eventName"
            value={eventName}
            onChangeText={setEventName}
          />
          {route?.params?.titleName === BracketFormatEnum.ROUND_ROBIN ? (
            <>
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                content="Labels.brackets.bracketType"
                style={createAndPlayStyles.enterTheDetailsText}
              />

              <CustomDropDown
                data={bracketTypeData}
                placeholder={t('Placeholders.SELECT_TYPE')}
                value={bracketType}
                setValue={setBracketType}
                containerStyle={createAndPlayStyles.pickerDropdownStyle}
                itemContainer={createAndPlayStyles.pickerListContainer}
              />
            </>
          ) : null}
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
            value={location ? location.court_name?.trim() : 'Add location'}
            label="Labels.brackets.location"
            onPress={() => setShowLocations(true)}
          />
          <View style={createAndPlayStyles.toggleOptionWrapper}>
            <ToggleOptions
              title="Labels.scramble.playoff"
              isToggled={playOff}
              onChangeToggle={setPlayOff}
            />
            <ToggleOptions
              title="Labels.scramble.setPrivate"
              isToggled={isPrivate}
              onChangeToggle={setIsPrivate}
            />
            <ToggleOptions
              title="Labels.scramble.allowPlayersToEnterScore"
              isToggled={allowEnterScore}
              onChangeToggle={setAllowEnterScore}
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
          activeOpacity={Opacity.opacity7}
          role={ButtonRole.transparentContainerYellow}
          width={Percentages.percent45}
          onPress={goBack}
          color={Color.white}
          title="Buttons.CANCEL"
        />
        <Button
          activeOpacity={Opacity.opacity7}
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

export default CreateAndPlay;
