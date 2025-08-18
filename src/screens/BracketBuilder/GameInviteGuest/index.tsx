import { View } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import Header from '@components/Header';
import { navigate } from '@utils/navUtils';
import Text from '@components/Text';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  CountInt,
  Durations,
  Fonts,
  FontSizes,
  LoaderSize,
  TimeInSeconds,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import { regex } from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';
import { CrossIcon } from '@assets/images';
import InputPhone from '@screens/HomeFeed/YourProfile/PersonalDetails/InputPhone';
import { CountryCodeListProps } from '@types/common';
import { isEmailValid } from '@utils/authUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { getGetInvitedList } from '../Invite/ManageInvites/hooks/getGetInvitedList';
import { InviteManuallyParams } from '@apis/Types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useAuth } from '@redux/hooks/useAuth';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import GameAcceptButton from '@components/BracketBuilder/UI/Game/GameAcceptButton';
import ModalView from '@components/ModalView';
import { ANIMATION_TYPE } from '@constants/enum';
import { GAME_DETAILS } from '@constants/screens';
import { BracketBuilderEnum } from '@enums/ENUM';
import { setToken } from '@utils/storageUtils';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { guestWithTokenUser } from '@redux/reducers/authRoles';

const GameInviteGuest = ({ isVisible, onRequestClose, inviteGameLinkInfo }) => {
  const route = useRoute();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const dispatch = useDispatch<AppDispatch>();

  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const { userData } = useGetUserDetails();

  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [inputType, setInputType] = useState<'email' | 'phone'>('email');
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps | null>(null);
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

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
        userData?.phone_country_id === Number(code?.id) &&
        !isUserCountrySet
      ) {
        setSelectedCountry(code);
        isUserCountrySet = true;
      }
    });

    if (!isUserCountrySet) {
      const locale = Intl.DateTimeFormat().resolvedOptions().locale;
      const country = locale.split('-')[CountInt.count1];
      const usaCode = CountryCodeList.find(
        c => c?.abbreviation_2_digit === country,
      );
      if (usaCode) {
        setSelectedCountry(usaCode);
      }
    }
  }, [CountryCodeList, userData]);

  const { inviteGuest, isLoading: loadingInviteManually } = getGetInvitedList();

  const { pickupGameData } = useGetPickupGameDetails();

  const checkValidField = () => {
    const completeAllFields = () => {
      ShowGlobalToast(
        'InputFieldError.ENTER_ALL_REQUIRED_FIELDS',
        ToastEnumType.error,
        TimeInSeconds.TIME_1000,
        ToastEnumType.modal,
      );
    };
    if (inputType === 'email') {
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
        default:
          handleContinue();
      }
    } else {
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
        case phone?.trim() === '':
          setPhoneError('InputFieldError.EMPTY_PHONE_ERROR');
          completeAllFields();
          break;
        case phone?.length < CountInt.count6:
          setPhoneError('InputFieldError.VALID_PHONE_ERROR');
          completeAllFields();
          break;
        default:
          handleContinue();
      }
    }
  };

  const handleContinue = () => {
    let params: InviteManuallyParams;
    if (inputType === 'email') {
      params = {
        first_name: firstName?.trim(),
        last_name: lastName?.trim(),
        phone: '',
        phone_country_id: Number(selectedCountry?.id),
        email: email?.trim(),
      };
    } else {
      params = {
        first_name: firstName?.trim(),
        last_name: lastName?.trim(),
        phone: phone?.trim(),
        phone_country_id: Number(selectedCountry?.id),
        email: '',
      };
    }
    inviteGuest(params, async(userData) => {
      onRequestClose();
      console.log(">>>token", userData)
      if(!userData?.token) {
        await setToken(userData?.token);
        dispatch(setUserToken(userData?.token));
        dispatch(guestWithTokenUser());
      }
      setTimeout(() => {
        navigate(GAME_DETAILS, {
          gameId: inviteGameLinkInfo?.gameId,
          isOrganizer: false,
          gameDayId: inviteGameLinkInfo?.gameDayId,
          routeFrom: BracketBuilderEnum.InviteCard,
        });
      }, Timeout.timeout1Sec);
    });
  };

  return (
    <ModalView
      transparent
      visible={isVisible}
      animationType={ANIMATION_TYPE.FADE}
      style={styles.safeAreaStyles}
      onRequestClose={onRequestClose}>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header
        title="Labels.scramble.gameInvitation"
        titleStyle={styles.headerTitleStyle}
        isShowLeftArrow={false}
        goBack={() => {}}
        rightElement={<CrossIcon color={theme.colors.text} />}
        onPressRightText={onRequestClose}
      />
      <KeyboardAwareScrollView style={styles.conatiner}>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontSmall4}
            content={t('Labels.brackets.youAreInvitedByGuest', {
              gameName: pickupGameData?.pickup_game?.name,
              gameLocation:
                pickupGameData?.pickup_game?.location_description || '',
            })}
            style={[styles.eventNametext, styles.marginBottomSmall]}
          />
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontSmall4}
            content={t('Labels.brackets.theOrganizerIs', {
              organizerName:
                pickupGameData?.organizer?.organizer_first_name +
                ' ' +
                pickupGameData?.organizer?.organizer_last_name,
            })}
            style={[styles.eventNametext, styles.marginBottomSmall]}
          />
          <View style={globalStyles.marginBottom18} />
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
          <View style={globalStyles.marginBottom8} />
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
          <View style={styles.inputContainerStyle}>
            <Text
              content={'Labels.scramble.sendInviteGuestDesc'}
              style={styles.sectionBlockTitleText}
            />
            <InputBox
              value={email}
              onChangeText={text => {
                setEmailError('');
                setPhoneError('');
                setInputType('email');
                setEmail(text);
              }}
              placeholder={'Placeholders.ENTER_EMAIL'}
              label={t('Labels.common.Email') + '*'}
              error={emailError}
            />
            <View style={globalStyles.marginBottom8} />
            <Text
              content={t('Placeholders.PHONE_NUMBER') + '*'}
              style={globalStyles.header2}
            />
            <InputPhone
              selectedCountry={selectedCountry}
              phoneNumberVal={phone}
              setPhoneNumberVal={text => {
                setEmailError('');
                setPhoneError('');
                setInputType('phone');
                setPhone(text);
              }}
              setSelectedCountry={setSelectedCountry}
              error={phoneError}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <GameAcceptButton
        onBackPress={onRequestClose}
        acceptTitle={'Buttons.SAVE'}
        cancelTitle={'Buttons.CANCEL'}
        customStyle={styles.buttonContainer}
        acceptButtonStyle={styles.acceptButtonContainer}
        acceptButtonTitleStyle={styles.cancelText}
        cancelButtonStyle={styles.cancelButtonContainer}
        cancelButtonTitleStyle={styles.acceptText}
        handleInviteFriend={checkValidField}
      />
      <ActivityIndicatorComponent
        size={LoaderSize.Large}
        color={theme.colors.primary}
        visible={loadingInviteManually}
      />
    </ModalView>
  );
};

export default GameInviteGuest;
