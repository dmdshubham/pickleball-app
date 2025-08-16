import React, { useEffect, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import moment from 'moment';
import TimePicker from '@react-native-community/datetimepicker';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Durations,
  FlexDirection,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  PAYWALL_OFFERINGS,
  Percentages,
  PickerDisplayEnum,
  PickerModeEnum,
  Spacing,
  Timeout,
  TimePickerButtonEnum,
  ToastEnumType,
} from '@constants/common';
import * as screens from '@constants/screens';
import Input from '@components/TextInput';
import {
  CalendarYellow,
  ClockWithBackgroundIcon,
  CrossIcon,
  DeleteTrashIcon,
  DuplicateIcon,
  LimeGreenCrossIcon,
  LocBlack,
  ProfileEdit,
} from '@assets/images';
import Button from '@components/Button';
import { goBack, navigate, pop } from '@utils/navUtils';
import CustomBottomSheet from '@components/CustomBottomSheet';
import AddCourt from '@screens/SetStatus/AddCourt';
import CalendarDateSelectModal from '@components/CalendarModal';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  CalendarGameType,
  CalenderMode,
  Times,
  TypeOfKeyEnum,
} from '@enums/ENUM';

import { createAndPlayStyles } from '../styles';
import { BracketCourtTypeProps, EditableRowPropTypes } from '../types';
import {
  kotcDuprBracketTypeData,
  roundRobinBracketTypeDummyData,
} from '../../../data/DummyDataList';
import { RootStackParamList } from '../../../types/navigationTypes';
import ToggleOptions from '../components/ToggleOption';
import { t } from 'i18next';
import CustomeDropDown from '@components/CustomeDropDown';
import useCreateNewPickupGame from '@redux/hooks/useCreateNewPickupGame';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { useEditPickupGameDetails } from '@redux/hooks/useEditPickupGameDetails';
import useDeletePickupGame from '@redux/hooks/useDeletePickupGame';
import { Buttons } from '@constants/labels';
import CommonAlertModal from '@components/CommonAlertModal';
import useDuplicatePickupGame from '@redux/hooks/useDuplicatePickupGame';
import { ShowGlobalToast } from '@utils/toastProvider';
import { usePaywall } from '@hooks/usePaywall';
import { createGameInfoStyles } from '../GameDetails/styles';
import { isAndroid, isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';

type CreateAndPlayRouteProps = RouteProp<RootStackParamList, 'CreateAndPlay'>;

const EditableRowWithIcon = ({
  label,
  value,
  iconComponent,
  onPress,
}: EditableRowPropTypes) => {
  return (
    <>
      {label && (
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.workSansMedium}
          lineHeight={Spacing.large3}
          content={label}
          style={createAndPlayStyles.enterTheDetailsText}
        />
      )}
      <TouchableOpacity activeOpacity={Opacity.opacity7} onPress={onPress}>
        <View style={createAndPlayStyles.addLocationWrapper}>
          {iconComponent}
          <View style={createAndPlayStyles.valueTextWrapper}>
            <Text
              color={Color.lightGrey}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
              content={value}
              lineHeight={Spacing.large3}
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

const CreateAndPlay = () => {
  const route = useRoute<CreateAndPlayRouteProps>();
  const { gameFormatId, isEdit, gameId, routeFromName, bracket_format_id } =
    route?.params;
  const [eventName, setEventName] = useState<string>(
    moment().format(DateFormat.MMM_DD_YYYY),
  );
  const [bracketType, setBracketType] = useState<string | number>(
    gameFormatId == CountInt.count1 ? CountInt.count7 : '',
  );
  const [location, setLocation] = useState<BracketCourtTypeProps>();
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [countInDupr, setCountInDupr] = useState<boolean>(
    gameFormatId === CountInt.count4,
  );
  const [allowEnterScore, setAllowEnterScore] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [dateAndTime, setDateAndTime] = useState<string>(
    t('Labels.brackets.now'),
  );
  const [pickupGameFormatId, setPickupGameFormatId] =
    useState<number>(gameFormatId);
  const { error, pickupGameData, getPickupGameData, resetPickupGameDetail } =
    useGetPickupGameDetails();
  const { sendNewPickupGameDetails, loading } = useCreateNewPickupGame();
  const { editGameResponse, resetEditGameDetail, editPickupGame } =
    useEditPickupGameDetails();
  const { duplicatePickupGameCall } = useDuplicatePickupGame();
  const { deleteGameResponse, deletePickupGameCall } = useDeletePickupGame();
  const [openDeleteAlert, setOpenDeleteAlert] = useState<boolean>(false);
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState<boolean>(false);
  const [showTimePicker, setShowTimePicker] = useState<boolean>(false);
  const [time, setTime] = useState<string | number>('Labels.brackets.now');
  const [date, setDate] = useState<string | number>('Labels.brackets.now');

  const { theme } = useTheme();
  const GameInfoStyles = createGameInfoStyles(theme);

  const { triggerPaywall, isSubscribed } = usePaywall();

  useEffect(() => {
    if (deleteGameResponse || editGameResponse) {
      resetEditGameDetail();
      if (routeFromName === screens.MY_GAMES) {
        goBack();
      } else {
        pop(2);
      }
    }
  }, [deleteGameResponse, editGameResponse]);

  useEffect(() => {
    if (isEdit) {
      getPickupGameData(gameId);
    }
  }, [isEdit]);

  useEffect(() => {
    if (pickupGameData?.pickup_game && isEdit) {
      const utcDateTime = moment(
        pickupGameData?.pickup_game?.date_time_start,
      ).utc();
      const localDateTime = utcDateTime.local();

      setDate(localDateTime.valueOf());
      setTime(localDateTime.valueOf());

      setEventName(pickupGameData?.pickup_game?.name);
      setBracketType(pickupGameData?.pickup_game?.format_id);
      setDateAndTime(pickupGameData?.pickup_game?.date_time_start);
      setLocation(
        pickupGameData?.pickup_game?.system_location_id != -1
          ? {
              location_id: pickupGameData?.pickup_game?.system_location_id,
              court_name: pickupGameData?.pickup_game?.location_description,
            }
          : {},
      );
      setIsPrivate(pickupGameData?.pickup_game?.set_private);
      setAllowEnterScore(
        pickupGameData?.pickup_game?.allow_players_to_enter_score,
      );
      setCountInDupr(pickupGameData?.pickup_game?.count_in_dupr_ratings);
      setPickupGameFormatId(pickupGameData?.pickup_game?.game_format_id);
    }
  }, [pickupGameData]);

  const maxDate = moment()
    .add(CountInt.count1, CalendarGameType.MONTH)
    .valueOf();
  const minDate = moment().valueOf();

  const isDisabled = !eventName || bracketType === '';

  const convertTimeToUtc = (time: string) => moment(time).utc().format();

  const _handleContinueButton = async (apiType: string) => {
    if (!isPrivate && !location?.court_name) {
      ShowGlobalToast(
        'Labels.toast.createPlayNowLocationRequire',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
      return;
    }

    const currentDate = moment().format(DateFormat.YYYY_MM_DD);
    const currentTime = moment()
      .add(CountInt.count10, Times.MINUTE)
      .format(DateFormat.HH_mm_ss);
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
            : typeof date === TypeOfKeyEnum.string &&
                typeof time === TypeOfKeyEnum.number
              ? convertTimeToUtc(`${currentDate} ${newTime}`)
              : convertTimeToUtc(`${currentDate} ${currentTime}`);

    const data = {
      category_id: CountInt.count2,
      bracket_format_id: bracket_format_id, // TODO : It is static "4" for Scramble and Round robin
      game_format_id: pickupGameFormatId,
      format_id: bracketType,
      name: eventName,
      gender: BracketBuilderEnum.ANY,
      score_format_id: CountInt.count4,
      date_time_start: dateAndTime,
      repeated: BracketBuilderEnum.REPEAT_NEVER,
      end_repeated: BracketBuilderEnum.REPEAT_NEVER,
      location_description: location?.court_name
        ? location?.court_name?.trim()
        : '',
      system_location_id: location?.location_id
        ? location?.location_id
        : CountInt.countMinus1,
      set_private: isPrivate,
      allow_players_to_enter_score: allowEnterScore,
      count_in_dupr_ratings: countInDupr,
    };
    if (apiType === BracketBuilderEnum.NEW_GAME) {
      const response = await sendNewPickupGameDetails(data);
      if (response) {
        navigate(screens.GAME_DETAILS, {
          isOrganizer: true,
          gameFormatId: pickupGameFormatId,
          gameId: response?.data?.results?.pickup_game?.uuid,
          gameDayId: response?.data?.results?.pickup_game_days[0]?.uuid,
          routeFrom: BracketFormatEnum.BASIC_INFO,
        });
      }
    } else {
      editPickupGame(data, gameId);
    }
  };

  const deleteGameCall = () => {
    setOpenDeleteAlert(false);
    deletePickupGameCall(pickupGameData?.pickup_game?.uuid);
  };

  const duplicatePickupGame = () => {
    duplicatePickupGameCall(gameId);
    setOpenDuplicateAlert(false);
  };

  const onPrivetToggle = async (isEnabled: boolean) => {
    if (isEnabled && !isSubscribed) {
      await triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES,
        onAlreadySubscribed: () => {
          setIsPrivate(true);
        },
        onClose: () => {
          setIsPrivate(false);
        },
      });
    } else {
      setIsPrivate(isEnabled);
    }
  };

  return (
    <CommonSafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={createAndPlayStyles.container}>
          {isEdit ? (
            <View style={createAndPlayStyles.notAcceptBtnContainer}>
              {pickupGameData?.is_Delete_enabled ? (
                <Button
                  rightImageComponent={<DeleteTrashIcon />}
                  width={Percentages.percent45}
                  title={Buttons.DELETE + ' '}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                  onPress={() => setOpenDeleteAlert(true)}
                />
              ) : null}
              <Button
                rightImageComponent={<DuplicateIcon />}
                iconColor={Color.chineseBlack}
                width={Percentages.percent48}
                color={Color.white}
                title={Buttons.DUPLICATE + ' '}
                role={ButtonRole.transparentContainerYellow}
                onPress={() => setOpenDuplicateAlert(true)}
              />
            </View>
          ) : null}
          <Text
            fontSize={FontSizes.fontLarge2}
            fontFamily={Fonts.workSansSemiBold}
            content={'Labels.brackets.playNow'}
          />
          <Text
            fontSize={FontSizes.fontLarge2}
            fontFamily={Fonts.workSansSemiBold}
            content={
              pickupGameFormatId == CountInt.count1
                ? 'Labels.scramble.scrambleTitle'
                : pickupGameFormatId === CountInt.count3
                  ? 'Labels.brackets.kingOfTheCourt'
                  : pickupGameFormatId === CountInt.count4
                    ? 'Labels.brackets.DUPRRattingSession'
                    : 'Labels.scramble.roundRobin'
            }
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
              rightImageComponent={
                eventName.length > CountInt.count0 ? (
                  <LimeGreenCrossIcon />
                ) : null
              }
              handleOnPress={() => setEventName('')}
            />
          </View>
          {pickupGameFormatId != CountInt.count1 ? (
            <>
              <Text
                content="Labels.scramble.bracketType"
                style={createAndPlayStyles.label}
              />
              <CustomeDropDown
                data={
                  pickupGameFormatId == CountInt.count4 ||
                  pickupGameFormatId == CountInt.count3
                    ? kotcDuprBracketTypeData
                    : roundRobinBracketTypeDummyData
                }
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
            iconComponent={
              <View style={createAndPlayStyles.calendarIconBg}>
                <CalendarYellow pathFill={Color.black} />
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
            iconComponent={<ClockWithBackgroundIcon />}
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
                fill={Color.lightGrey}
                height={Spacing.xLarge3}
                width={Spacing.xLarge3}
              />
            }
            value={
              location?.court_name
                ? location?.court_name?.trim()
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
              onChangeToggle={onPrivetToggle}
            />
            <ToggleOptions
              title="Labels.scramble.allowPlayersToEnterScore"
              isToggled={allowEnterScore}
              onChangeToggle={setAllowEnterScore}
            />
            {pickupGameFormatId !== CountInt.count4 ? (
              <ToggleOptions
                title="Labels.scramble.countDuprRating"
                isToggled={countInDupr}
                onChangeToggle={setCountInDupr}
              />
            ) : null}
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
          onPress={() =>
            _handleContinueButton(
              isEdit ? BracketBuilderEnum.EDIT : BracketBuilderEnum.NEW_GAME,
            )
          }
          title={isEdit ? 'Buttons.SAVE' : 'Buttons.CONTINUE'}
          disabled={isDisabled}
        />
      </View>
      <CustomBottomSheet
        containerStyle={createAndPlayStyles.locationBottomSheet}
        onClose={() => setShowLocations(false)}
        visible={showLocations}>
        <View style={createAndPlayStyles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
            content={'Labels.brackets.selectLocation'}
          />
          <TouchableOpacity
            style={createAndPlayStyles.popupHeaderCrossIcon}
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

      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openDeleteAlert}
        setSheetVisible={setOpenDeleteAlert}
        onPressFilledButton={() => setOpenDeleteAlert(false)}
        onPressTransparentButton={() => {
          setOpenDeleteAlert(false);
          setTimeout(() => {
            deleteGameCall();
          }, Timeout.timeout200);
        }}
        filledButtonTitle={'Buttons.NO'}
        transparentButtonTitle="Buttons.YES"
        buttonDirection={FlexDirection.row}
        content="Alert.deleteConfirmation"
        contentStyle={GameInfoStyles.contentTextStyle}
        modalContainerStyle={GameInfoStyles.alertBoxContainer}
        buttonContainerStyle={GameInfoStyles.alertModalButtonWrapper}>
        <Text
          fontSize={FontSizes.fontSmall4}
          fontFamily={Fonts.interRegular}
          content="Alert.deleteDescription"
        />
      </CommonAlertModal>

      <CommonAlertModal
        isSheetVisible={openDuplicateAlert}
        setSheetVisible={setOpenDuplicateAlert}
        content={'Labels.scramble.duplicateGameText'}
        onPressFilledButton={() => duplicatePickupGame()}
        onPressTransparentButton={() => setOpenDuplicateAlert(false)}
        filledButtonTitle={'Buttons.YES'}
        showBlurBackground={true}
      />
    </CommonSafeAreaView>
  );
};

export default CreateAndPlay;