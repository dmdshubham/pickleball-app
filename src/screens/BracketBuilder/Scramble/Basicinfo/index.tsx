import React, { useState } from 'react';
import { View, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import {
  Color,
  FontSizes,
  Fonts,
  IconSize,
  InputMode,
  Length,
  Opacity,
  Spacing,
} from '@constants/common';
import { styles } from './styles';
import Text from '@components/Text';
import Input from '@components/TextInput';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  roundRobinBracketTypeDummyData,
  scrambleAgeData,
  scrambleGenderDummyData,
  scrambleRepeatDummyData,
  scrambleStopAutomationPriorData,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import { useTranslation } from 'react-i18next';
import { ADD_PLAYEERS } from '@constants/screens';
import DateTimeComponent from './components/DateTimeComponent';
import { DateData } from 'react-native-calendars';
import CustomBottomSheet from '@components/CustomBottomSheet';
import {
  bracketBuilderStyles,
  createAndPlayStyles,
} from '@screens/BracketBuilder/styles';
import { CrossIcon, LocBlack, ProfileEdit } from '@assets/images';
import AddCourt from '@screens/SetStatus/AddCourt';
import { CourtTypeProps } from '@screens/SetStatus/AddCourt/Types/types';
import { EditableRowPropTypes } from '@screens/BracketBuilder/types';
import { useRoute } from '@react-navigation/native';
import { BracketFormatEnum } from '@enums/ENUM';

const ScrambleBasicinfo = ({}) => {
  const { t } = useTranslation();
  const route = useRoute();
  const { format } = route.params;
  const [eventName, setEventName] = useState('');
  const [bracketType, setBracketType] = useState('');
  const [scrambleType, setScrambleType] = useState('');
  const [gender, setGender] = useState('');
  const [isWaitingList, setIsWaitingList] = useState(false);
  const [isPlayOff, setIsPlayOff] = useState(false);
  const [isPrivet, setIsPrivet] = useState(false);
  const [countRating, setCountRating] = useState(false);
  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');
  const [repeatValue, setRepeatValue] = useState('');
  const [ratingFrom, setRatingFrom] = useState('');
  const [ratingTo, setRatingTo] = useState('');
  const [selectedDate, setSelectedDate] = useState<DateData | null>(null);
  const [automationValue, setAutomationValue] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [allowInvite, setAllowInvite] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [location, setLocation] = useState<CourtTypeProps>();

  const checkNextButton = () => {};

  const onClickNext = () => {
    navigate(ADD_PLAYEERS);
  };

  const onWaitingListToggle = (isEnabled: boolean) => {
    setIsWaitingList(isEnabled);
  };
  const onPlayoffToggle = (isEnabled: boolean) => {
    setIsPlayOff(isEnabled);
  };
  const onPrivetToggle = (isEnabled: boolean) => {
    setIsPrivet(isEnabled);
  };
  const onCountRatingToggle = (isEnabled: boolean) => {
    setCountRating(isEnabled);
  };
  const allowPlayerInviteToggle = (isEnabled: boolean) => {
    setAllowInvite(isEnabled);
  };

  const handleRatingInput = (val: string) => {
    if (val === '') {
      setRatingTo('');
      return;
    }
    if (val === '.' || /^[2-8]\.?$/.test(val)) {
      setRatingTo(val);
      return;
    }
    if (/^[2-8]$/.test(val)) {
      val = `${val}.`;
    }
    const regex = /^[2-8]\.\d{0,3}$/;
    if (regex.test(val)) {
      setRatingTo(val);
    }
  };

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
        <View style={createAndPlayStyles.addLocationWrapper}>
          {iconComponent}
          <View style={createAndPlayStyles.valueTextWrapper}>
            <Text
              color={Color.lightGrey}
              fontSize={FontSizes.fontMedium3}
              content={value}
            />
          </View>
          <TouchableOpacity
            onPress={onPress}
            style={createAndPlayStyles.profileEdit}>
            <ProfileEdit size={IconSize.large4} />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            content={
              format == BracketFormatEnum.SCRAMBLE
                ? 'Labels.scramble.scrambleTitle'
                : 'Labels.scramble.roundRobin'
            }
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge4}
            style={styles.setLoc}
          />
          <Text
            content={'Labels.scramble.scrambleInfoDesc'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.setDesc}
          />

          <View style={styles.inputContainerStyle}>
            <Input
              value={eventName}
              onChangeText={value => setEventName(value)}
              placeholder={'Labels.scramble.enterEventName'}
              label={'Labels.scramble.eventName'}
              containerStyle={styles.innerInputStyle}
            />
          </View>
          {format == BracketFormatEnum.ROUND_ROBIN ? (
            <>
              <Text
                content={'Labels.scramble.bracketType'}
                style={styles.label}
              />
              <CustomeDropDown
                data={roundRobinBracketTypeDummyData}
                value={bracketType}
                setValue={setBracketType}
                placeholder={t('Labels.scramble.any')}
                dropDownStyle={styles.marginBottomlarge1}
              />
            </>
          ) : null}

          <Text content={'Labels.scramble.gender'} style={styles.label} />

          <CustomeDropDown
            data={scrambleGenderDummyData}
            value={gender}
            setValue={setGender}
            placeholder={t('Labels.scramble.any')}
          />

          <Text
            content={'Labels.scramble.ageRange'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <View style={styles.rowFlex}>
            <View>
              <Text
                content={'Labels.scramble.from'}
                style={[styles.label, styles.marginBottomSmall3]}
              />

              <CustomeDropDown
                data={scrambleAgeData}
                value={fromValue}
                setValue={setFromValue}
                dropDownStyle={{ width: Spacing.spacing100 }}
                placeholder={t('Labels.scramble.any')}
              />
            </View>
            <View>
              <Text
                content={'Labels.scramble.to'}
                style={[
                  styles.label,
                  styles.marginBottomSmall3,
                  { marginLeft: Spacing.large2 },
                ]}
              />
              <CustomeDropDown
                data={scrambleAgeData}
                value={toValue}
                setValue={setToValue}
                dropDownStyle={{
                  width: Spacing.spacing100,
                  marginLeft: Spacing.large2,
                }}
                placeholder={t('Labels.scramble.any')}
              />
            </View>
          </View>

          <Text
            content={'Labels.scramble.ratingRange'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <View style={styles.rowFlex}>
            <View>
              <Text
                content={'Labels.scramble.from'}
                style={[styles.label, styles.marginBottomSmall3]}
              />
              <TextInput
                style={styles.maxPlayerInput}
                placeholder={t('Placeholders.PLACEHOLDER_ZERO')}
                placeholderTextColor={Color.dimGray}
                keyboardType={InputMode.numeric}
                value={ratingFrom}
                onChangeText={val => setRatingFrom(val)}
                maxLength={Length.length5}
              />
            </View>
            <View>
              <Text
                content={'Labels.scramble.to'}
                style={[
                  styles.label,
                  styles.marginBottomSmall3,
                  { marginLeft: Spacing.large2 },
                ]}
              />
              <TextInput
                style={[styles.maxPlayerInput, { marginLeft: Spacing.large2 }]}
                placeholder={t('Placeholders.PLACEHOLDER_ZERO')}
                placeholderTextColor={Color.dimGray}
                keyboardType={InputMode.numeric}
                value={ratingTo}
                onChangeText={val => handleRatingInput(val)}
                maxLength={5}
              />
            </View>
          </View>

          <Text
            content={'Labels.scramble.scoreFormat'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          {/*TODO: scoreFormat data comes from backend as per discuss with nick */}

          <CustomeDropDown
            data={scrambleGenderDummyData}
            value={scrambleType}
            setValue={setScrambleType}
            placeholder={t('Labels.scramble.scoreFormatPlaceholder')}
          />

          <Text
            content={'Labels.scramble.maxPlayers'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          {/*TODO: maxplayer data comes from backend as per discuss with nick */}

          <CustomeDropDown
            data={scrambleGenderDummyData}
            value={scrambleType}
            setValue={setScrambleType}
            placeholder={t('Labels.scramble.unlimited')}
          />

          <Text
            content={'Labels.scramble.dateTime'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <DateTimeComponent
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            setSelectedTime={setSelectedTime}
            selectedTime={selectedTime}
          />

          <Text
            content={'Labels.scramble.repeat'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <CustomeDropDown
            data={scrambleRepeatDummyData}
            value={repeatValue}
            setValue={setRepeatValue}
            placeholder={t('Labels.scramble.never')}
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
                : t('Labels.scramble.addLocation')
            }
            label="Labels.brackets.location"
            onPress={() => setShowLocations(true)}
          />

          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.waitingList'}
            />
            <ToggleSwitch onChangeToggle={onWaitingListToggle} />
          </View>

          {isWaitingList && (
            <>
              <Text
                content={'Labels.scramble.stopAutomationPrior'}
                style={[styles.label, styles.marginBottomSmall3]}
              />
              <CustomeDropDown
                data={scrambleStopAutomationPriorData}
                value={automationValue}
                setValue={setAutomationValue}
                placeholder={t('Labels.scramble.any')}
              />
            </>
          )}

          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.playoff'}
            />
            <ToggleSwitch onChangeToggle={onPlayoffToggle} />
          </View>

          {/*TODO: specifyGroupMove data comes from backend as per discuss with nick */}

          {isPlayOff && (
            <>
              <Text
                content={'Labels.scramble.specifyGroupMove'}
                style={[styles.label, styles.marginBottomSmall3]}
              />
              <CustomeDropDown
                data={scrambleStopAutomationPriorData}
                value={automationValue}
                setValue={setAutomationValue}
                placeholder={t('Labels.scramble.any')}
              />
            </>
          )}
          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.setPrivate'}
            />
            <ToggleSwitch onChangeToggle={onPrivetToggle} />
          </View>
          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.allowInvitePlayers'}
            />
            <ToggleSwitch onChangeToggle={allowPlayerInviteToggle} />
          </View>
          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.countDuprRating'}
            />
            <ToggleSwitch onChangeToggle={onCountRatingToggle} />
          </View>
        </ScrollView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            style={styles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.CONTINUE'}
            role={checkNextButton()}
            onBackPress={() => goBack()}
            onNextPress={onClickNext}
          />
        </View>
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
    </CommonSafeAreaView>
  );
};

export default ScrambleBasicinfo;
