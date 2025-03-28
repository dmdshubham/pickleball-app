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
  Times,
} from '@enums/ENUM';

import { bracketBuilderStyles, createAndPlayStyles } from '../styles';
import { EditableRowPropTypes } from '../types';
import { roundRobinBracketTypeDummyData } from '../../../data/DummyDataList';
import { RootStackParamList } from '../../../types/navigationTypes';
import ToggleOptions from '../components/ToggleOption';
import { t } from 'i18next';
import CustomeDropDown from '@components/CustomeDropDown';
import useCreateNewPickupGame from '@redux/hooks/useCreateNewPickupGame';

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
  const { gameFormatId } = route?.params;
  const [eventName, setEventName] = useState<string>(
    moment().format(DateFormat.MMM_DD_YYYY),
  );
  const [bracketType, setBracketType] = useState<string | number>(
    gameFormatId == CountInt.count1 ? CountInt.count7 : '',
  );
  const [dateTime, setDateTime] = useState<string>('');
  const [location, setLocation] = useState<CourtTypeProps>();
  const [playOff, setPlayOff] = useState<boolean>(false);
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [countInDupr, setCountInDupr] = useState<boolean>(false);
  const [allowEnterScore, setAllowEnterScore] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [dateAndTime, setDateAndTime] = useState<string>(
    t('Labels.brackets.now'),
  );

  const { sendNewPickupGameDetails, loading } = useCreateNewPickupGame();

  const maxDate = moment()
    .add(CountInt.count1, CalendarGameType.MONTH)
    .valueOf();
  const minDate = moment().valueOf();

  const isDisabled = !eventName || bracketType === '';

  const _handleContinueButton = async () => {
    const currentDateTimeWithBuffer = moment()
      .add(CountInt.count10, Times.MINUTES)
      .toISOString();

    const data = {
      bracket_format_id: CountInt.count4, // TODO : It is static "4" for Scramble and Round robin
      game_format_id: gameFormatId,
      format_id: bracketType,
      name: eventName,
      gender: BracketBuilderEnum.ANY,
      score_format_id: CountInt.countMinus1,
      date_time_start:
        dateAndTime === BracketBuilderEnum.NOW
          ? currentDateTimeWithBuffer
          : dateAndTime,
      repeated: BracketBuilderEnum.REPEAT_NEVER,
      end_repeated: BracketBuilderEnum.REPEAT_NEVER,
      location_description: location?.court_name
        ? location?.court_name?.trim()
        : '',
      system_location_id: location?.location_id
        ? location?.location_id
        : CountInt.countMinus1,
      set_private: isPrivate,
      count_in_dupr_ratings: countInDupr,
    };

    const response = await sendNewPickupGameDetails(data);

    if (response) {
      navigate(screens.PICKUP_CREATED_GAMES, {
        isOrganiser: true,
        gameFormatId: gameFormatId,
        gameId: response?.data?.results?.pickup_game?.uuid,
        gameDayId: response?.data?.results?.pickup_game_days[0]?.uuid,
        routeFrom: BracketFormatEnum.BASIC_INFO,
      });
    }
  };

  return (
    <CommonSafeAreaView style={createAndPlayStyles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={createAndPlayStyles.container}>
          <Text
            fontSize={FontSizes.fontLarge2}
            fontFamily={Fonts.workSansSemiBold}
            content={'Labels.brackets.playNow'}
            style={createAndPlayStyles.playNowText}
          />
          <Text
            fontSize={FontSizes.fontLarge2}
            fontFamily={Fonts.workSansSemiBold}
            content={route?.params?.titleName}
          />
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.interRegular}
            content="Labels.scramble.scrambleInfoDesc"
            style={createAndPlayStyles.enterTheDetailsText}
          />
          <View style={createAndPlayStyles.eventNameInput}>
            <Input
              value={eventName}
              onChangeText={value => setEventName(value)}
              placeholder={'Labels.scramble.enterEventName'}
              label={'Labels.scramble.eventName'}
              containerStyle={createAndPlayStyles.innerInputStyle}
              inputStyle={createAndPlayStyles.inputStyle}
              parentStyle={{ marginBottom: Spacing.xxSmall }}
            />
          </View>
          {route?.params?.titleName === BracketFormatEnum.ROUND_ROBIN ? (
            <>
              <Text
                content="Labels.scramble.bracketType"
                style={createAndPlayStyles.label}
              />
              <CustomeDropDown
                data={roundRobinBracketTypeDummyData}
                value={bracketType}
                setValue={setBracketType}
                placeholder={t('Labels.scramble.select')}
                dropDownStyle={[createAndPlayStyles.dropDownStyle]}
                placeholderStyle={createAndPlayStyles.placeholderStyle}
                selectedTextStyle={createAndPlayStyles.placeholderStyle}
              />
            </>
          ) : null}
          <EditableRowWithIcon
            iconComponent={<ClockWithBackgroundIcon />}
            value={
              dateAndTime === BracketBuilderEnum.NOW
                ? 'Labels.brackets.now'
                : moment(dateAndTime).format(DateFormat.MMM_DD_YYY_h_MM_A)
            }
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
            {/* Will add it in phase 2 */}
            {/* <ToggleOptions
              title="Labels.scramble.playoff"
              isToggled={playOff}
              onChangeToggle={setPlayOff}
            /> */}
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
        selectedTime={val => setDateAndTime(moment(val).toISOString())}
      />
    </CommonSafeAreaView>
  );
};

export default CreateAndPlay;
