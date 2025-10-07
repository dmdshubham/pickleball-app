import { ScrollView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Durations,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
  TimeInSeconds,
  ToastEnumType,
} from '@constants/common';
import Button from '@components/Button';
import { RouteProp, useIsFocused, useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import { regex } from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';
import InputPhone from '@screens/HomeFeed/YourProfile/PersonalDetails/InputPhone';
import { CountryCodeListProps } from '../../../types/common';
import { useAuth } from '@redux/hooks/useAuth';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import {
  gameCompletedStatusList,
  statusList,
} from '../../../data/DummyDataList';
import DynamicRadioButton from '@components/RadioButton';
import { RootStackParamList } from '../../../types/navigationTypes';
import { Status, updateStatusApiEnum, UserStatus } from '@enums/ENUM';
import { putUpdateGameDayStatus } from '@redux/reducers/bracketsSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { isEmailValid } from '@utils/authUtils';
import moment from 'moment-timezone';

type ExistEditPlayerRouteProps = RouteProp<
  RootStackParamList,
  'ExistPlayerEdit'
>;

type PlayerStatusArrayProps = {
  id: string;
  label: string;
  isSelected: boolean;
  description: string;
};

const ExistEditPlayer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const route = useRoute<ExistEditPlayerRouteProps>();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const {
    item,
    isWaiting,
    isAdminOrganizer,
    gameDayId,
    isGameComplete,
    disableUpdateStatus,
    currentGameDayInfo,
    eventName,
  } = route.params;
  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const isFocused = useIsFocused();
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps | null>(null);
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showLoader, setShowLoader] = useState<boolean>(false);
  const [playerStatusArr, setPlayerStatusArr] =
    useState<PlayerStatusArrayProps[]>();
  useEffect(() => {
    if (!item) {
      return;
    }
    setFirstName(item.first_name || '');
    setLastName(item.last_name || '');
    setEmail(item.email || '');
    setPhone(item.phone || '');
    setStatus(item.status || '');
  }, [item]);

  useEffect(() => {
    if (isGameComplete) {
      setPlayerStatusArr(gameCompletedStatusList);
    } else {
      setPlayerStatusArr(statusList);
    }
  }, [isGameComplete, isFocused]);

  const checkValidField = () => {
    const completeAllFields = () => {
      ShowGlobalToast(
        'InputFieldError.ENTER_ALL_REQUIRED_FIELDS',
        ToastEnumType.error,
        TimeInSeconds.TIME_1000,
        ToastEnumType.modal,
      );
    };

    if (!isEditable) {
      handleContinue(status);
      return;
    }

    switch (true) {
      case firstName?.trim() === '':
        setFirstNameError('InputFieldError.EMPTY_NAME');
        completeAllFields();
        break;
      case firstName?.length < CountInt.count3:
        setFirstNameError('InputFieldError.VALID_FIRST_NAME');
        completeAllFields();
        break;
      case lastName?.trim() === '':
        setLastNameError('InputFieldError.EMPTY_SURNAME');
        completeAllFields();
        break;
      case lastName?.length < CountInt.count3:
        setLastNameError('InputFieldError.VALID_LAST_NAME');
        completeAllFields();
        break;
      case email?.trim() === '':
        setEmailError('InputFieldError.EMPTY_EMAIL_ERROR');
        completeAllFields();
        break;
      case !isEmailValid(email):
        setEmailError('InputFieldError.VALID_EMAIL');
        completeAllFields();
        break;
      case phone?.trim() === '':
        setPhoneError('InputFieldError.EMPTY_PHONE_ERROR');
        completeAllFields();
        break;
      case phone?.length < CountInt.count6:
        setPhoneError('InputFieldError.VALID_PHONE_ERROR');
        completeAllFields();
        break;
      default:
        handleContinue(status);
    }
  };

  useEffect(() => {
    fetchCountryCodeList();
  }, []);

  useEffect(() => {
    if (!CountryCodeList?.length) {
      return;
    }
    let isUserCountrySet = false;
    CountryCodeList?.forEach(code => {
      if (
        item?.country_abbreviation === code?.abbreviation &&
        !isUserCountrySet
      ) {
        setSelectedCountry(code);
        isUserCountrySet = true;
      }
    });

    if (!isUserCountrySet) {
      const locale = Intl.DateTimeFormat().resolvedOptions().locale;
      const country = locale.split('-')[1];
      const usaCode = CountryCodeList.find(
        c => c?.abbreviation_2_digit === country,
      );
      if (usaCode) {
        setSelectedCountry(usaCode);
      }
    }
  }, [CountryCodeList, item]);

  const getFilteredStatusArray = useCallback(() => {
    if (!playerStatusArr) return [];

    return playerStatusArr.filter(val => {
      if (isAdminOrganizer) {
        if (disableUpdateStatus) {
          return val.id === status;
        } else if (status === UserStatus.PENDING) {
          return val.id === UserStatus.PENDING;
        } else if (isWaiting && status === UserStatus.NOT_PLAYING) {
          return val.id === status || val.id === UserStatus.WAITING_LISTED;
        } else if (status === UserStatus.NOT_PLAYING && !isWaiting) {
          return val.id === status || val.id === UserStatus.PLAYING;
        } else if (!isWaiting && status === UserStatus.PLAYING) {
          return val.id === status || val.id === UserStatus.NOT_PLAYING;
        }
      } else {
        if (disableUpdateStatus) {
          return val.id === status;
        } else if (status === UserStatus.NOT_PLAYING && isWaiting) {
          return val.id === status || val.id === UserStatus.WAITING_LISTED;
        } else if (status === UserStatus.NOT_PLAYING && !isWaiting) {
          return (
            val.id === UserStatus.NOT_PLAYING || val.id === UserStatus.PLAYING
          );
        } else if (status === UserStatus.WAITING_LISTED && isWaiting) {
          return val.id === UserStatus.NOT_PLAYING || val.id === status;
        } else if (!isWaiting && status === UserStatus.PLAYING) {
          return val.id === status || val.id === UserStatus.NOT_PLAYING;
        }
      }
      return false;
    });
  }, [
    playerStatusArr,
    isAdminOrganizer,
    disableUpdateStatus,
    status,
    isWaiting,
  ]);

  const filterStatusArray = getFilteredStatusArray();

  const renderTabTitle = (status: string) => {
    switch (status) {
      case UserStatus.PLAYING:
        return updateStatusApiEnum.playing;
      case UserStatus.NOT_PLAYING:
        return updateStatusApiEnum.not_paying;
      case UserStatus.WAITING_LISTED:
        return updateStatusApiEnum.waitlisted;
      default:
        return '';
    }
  };

  const handleContinue = useCallback((updateStatus: string) => {
    if (item && gameDayId) {
      setShowLoader(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: gameDayId,
          status: renderTabTitle(updateStatus),
          player_id: item?.uuid,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            ShowGlobalToast(
              'Labels.toast.statusUpdateSuccess',
              ToastEnumType.success,
              Durations.Low,
              ToastEnumType.modal,
              true,
            );
          }
        })
        .finally(() => setShowLoader(false));
    }
  }, []);

  const disabledButton =
    isGameComplete || disableUpdateStatus || item.status === status
      ? true
      : false;
  const deviceTimezone = moment.tz.guess();

  return (
    <CommonSafeAreaView>
      {showLoader && (
        <View style={styles.loadingIndicatorStyle}>
          <ActivityIndicatorComponent withModal={false} visible={showLoader} />
        </View>
      )}
      <Header
        title={'Buttons.BACK'}
        titleStyle={styles.headerTitleStyle}
        goBack={goBack}
      />
      <ScrollView style={styles.safeAreaStyles}>
        <View style={styles.parentContainerStyle}>
          <View style={styles.gameDetailsContainer}>
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              content={eventName ?? ''}
              lineHeight={Spacing.large3}
              numberOfLines={CountInt.count2}
            />
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              content={moment(currentGameDayInfo?.StartTime)
                .tz(deviceTimezone)
                .format(DateFormat.ddd_MMM_DD_coma_h_MM_A_z)}
              lineHeight={Spacing.large2}
            />
          </View>
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content={'Labels.scramble.playerInfo'}
            style={[styles.eventNametext, styles.marginBottomSmall]}
          />
          {status === UserStatus.PENDING ? (
            <Text
              content="Labels.scramble.pendingStatusInfo"
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
            />
          ) : null}
          <View style={globalStyles.marginBottom18} />
          <Text
            content={'Labels.onboarding.status'}
            style={globalStyles.header2}
          />
          <DynamicRadioButton
            isRow={true}
            data={filterStatusArray}
            selected={{ type: status }}
            onSelectionChange={item => setStatus(item?.id)}
            style={styles.skillContainer}
            activeIconColor={theme.colors.primary}
            textStyle={styles.placeholderStyle}
            reverse
          />
          <View style={globalStyles.marginBottom18} />
          <View style={styles.separatorView} />
          <View style={globalStyles.marginBottom18} />
          {isEditable ? (
            <InputBox
              value={firstName?.replace(regex.removeSpaces, '')}
              onChangeText={text => {
                setFirstNameError('');
                setFirstName(text);
              }}
              placeholder={'Placeholders.ENTER_FIRST_NAME'}
              label={t('Labels.onboarding.firstName') + '*'}
              maxLength={CountInt.count20}
              error={firstNameError}
            />
          ) : (
            <>
              <Text
                content={t('Labels.onboarding.firstName')}
                style={globalStyles.header2}
              />
              <View style={styles.marginBottomSmall} />
              <Text
                content={
                  firstName ? firstName?.replace(regex.removeSpaces, '') : '--'
                }
                style={[styles.placeholderStyle, { color: theme.colors.text }]}
              />
              <View style={styles.marginBottomSmall} />
            </>
          )}
          <View style={globalStyles.marginBottom8} />
          {isEditable ? (
            <InputBox
              value={lastName?.replace(regex.removeSpaces, '')}
              onChangeText={text => {
                setLastNameError('');
                setLastName(text);
              }}
              placeholder={'Placeholders.ENTER_LAST_NAME_FORM'}
              label={t('Labels.onboarding.lastName') + '*'}
              maxLength={CountInt.count20}
              error={lastNameError}
            />
          ) : (
            <>
              <Text
                content={t('Labels.onboarding.lastName')}
                style={globalStyles.header2}
              />
              <View style={styles.marginBottomSmall} />
              <Text
                content={
                  lastName ? lastName?.replace(regex.removeSpaces, '') : '--'
                }
                style={[styles.placeholderStyle, { color: theme.colors.text }]}
              />
              <View style={styles.marginBottomSmall} />
            </>
          )}
          <View style={styles.marginBottomSmall} />
          {isEditable ? (
            <InputBox
              value={email}
              onChangeText={text => {
                setEmailError('');
                setEmail(text);
              }}
              placeholder={'Placeholders.ENTER_EMAIL'}
              label={'Labels.myAccount.emailAddress'}
              error={emailError}
            />
          ) : (
            <>
              <Text
                content={'Labels.myAccount.emailAddress'}
                style={globalStyles.header2}
              />
              <View style={styles.marginBottomSmall} />
              <Text
                content={email ? email : '--'}
                style={[styles.placeholderStyle, { color: theme.colors.text }]}
              />
              <View style={styles.marginBottomSmall} />
            </>
          )}
          <View style={styles.marginBottomSmall} />
          <Text
            content={'Placeholders.ENTER_PHONE_FORM'}
            style={globalStyles.header2}
          />
          {isEditable ? (
            <InputPhone
              selectedCountry={selectedCountry}
              phoneNumberVal={phone}
              setPhoneNumberVal={text => {
                setPhoneError('');
                setPhone(text);
              }}
              setSelectedCountry={setSelectedCountry}
              error={phoneError}
            />
          ) : (
            <>
              <Text
                content={
                  phone
                    ? `${typeof selectedCountry === 'string' ? selectedCountry?.split(' ')[1] : selectedCountry?.international_country_calling_code} ${phone?.slice(1)}`
                    : '--'
                }
                style={[styles.placeholderStyle, { color: theme.colors.text }]}
              />
              <View style={styles.marginBottomSmall} />
            </>
          )}
        </View>
      </ScrollView>
      {status !== UserStatus.PENDING && (
        <View style={styles.bottomButtonsWrapper}>
          <Button
            width={Percentages.percent48}
            color={Color.white}
            title={'Buttons.CANCEL'}
            titleStyle={[styles.buttonText, { color: theme.colors.text }]}
            role={ButtonRole.transparentContainerYellow}
            onPress={goBack}
            activeOpacity={Opacity.opacity8}
          />
          <Button
            activeOpacity={Opacity.opacity7}
            width={Percentages.percent48}
            onPress={checkValidField}
            disabled={disabledButton}
            role={disabledButton ? ButtonRole.default : ButtonRole.primary}
            title={'Buttons.SAVE'}
            titleStyle={
              !disabledButton ? styles.buttonText : styles.buttonDisableText
            }
          />
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default ExistEditPlayer;
