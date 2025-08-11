import { ScrollView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from '../GameEditPlayer/styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import Text from '@components/Text';
import {
  ButtonRole,
  CountInt,
  Durations,
  Fonts,
  FontSizes,
  LoaderSize,
  Opacity,
  Percentages,
  TimeInSeconds,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Button from '@components/Button';
import { useRoute } from '@react-navigation/native';
import { Labels } from '@constants/labels';
import { useEffect, useState } from 'react';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import { regex } from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';
import DynamicRadioButton from '@components/RadioButton';
import { editUserOptions } from '../../../data/DummyDataList';
import { CrossIcon } from '@assets/images';
import InputPhone from '@screens/HomeFeed/YourProfile/PersonalDetails/InputPhone';
import { CountryCodeListProps } from '@types/common';
import { useAuth } from '@redux/hooks/useAuth';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { isEmailValid } from '@utils/authUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { getGetInvitedList } from '../Invite/ManageInvites/hooks/getGetInvitedList';
import { InviteManuallyParams } from '@apis/Types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const GameInvitePlayer = () => {
  const route = useRoute();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [inputType, setInputType] = useState<string>('email');
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps | null>(null);
  const [countryCode, setCountryCode] = useState(null);
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const { inviteManually, isLoading: loadingInviteManually } =
    getGetInvitedList();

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

  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const { userData } = useGetUserDetails();
  useEffect(() => {
    fetchCountryCodeList();
  }, []);

  useEffect(() => {
    if (!CountryCodeList?.length) {
      return;
    }
    const countryCodeList = [];
    let isUserCountrySet = false;
    CountryCodeList?.forEach(code => {
      const label = `${code?.abbreviation_2_digit} ${code?.international_country_calling_code}`;
      const value = label;
      countryCodeList?.push({
        id: Number(code?.id),
        label,
        value,
      });
      if (
        userData?.phone_country_id === Number(code?.id) &&
        !isUserCountrySet
      ) {
        setSelectedCountry(label);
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
        const fallbackLabel = `${usaCode.abbreviation_2_digit} ${usaCode.international_country_calling_code}`;
        setSelectedCountry(fallbackLabel);
      }
    }

    setCountryCode(countryCodeList);
  }, [CountryCodeList, userData]);

  const {
    gameId,
    heading = Labels.common.tier1,
    tierId,
  } = route.params as {
    gameId: string;
    heading: string;
    tierId: string | number;
  };

  const handleContinue = () => {
    const params: InviteManuallyParams = {
      tier_id: tierId,
      game_id: gameId,
      first_name: firstName?.trim(),
      last_name: lastName?.trim(),
      phone: phone?.trim(),
      phone_country_id: Number(selectedCountry?.id),
      email: email?.trim(),
    };
    inviteManually(params, () => {
      ShowGlobalToast(
        Labels.newGroup.inviteManually,
        ToastEnumType.success,
        Durations.High,
        ToastEnumType.modal,
      );
      setTimeout(() => goBack(), Timeout.timeout1Sec);
    });
  };

  return (
    <CommonSafeAreaView>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header
        title="Labels.scramble.invitePlayerManually"
        titleStyle={styles.headerTitleStyle}
        isShowLeftArrow={false}
        goBack={() => {}}
        rightElement={<CrossIcon color={theme.colors.text} />}
        onPressRightText={goBack}
      />
      <ScrollView>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content={heading}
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
              content={'Labels.scramble.sendInvitationVia'}
              style={styles.sectionBlockTitleText}
            />
            <DynamicRadioButton
              isRow={true}
              data={editUserOptions}
              selected={{ type: inputType }}
              onSelectionChange={item => {
                setEmailError('');
                setPhoneError('');
                setInputType(item.id);
              }}
              style={styles.skillContainer}
              activeIconColor={theme.colors.primary}
              reverse
            />
          </View>
          <View style={globalStyles.marginBottom18} />
          {inputType === 'email' ? (
            <InputBox
              value={email}
              onChangeText={text => {
                setEmailError('');
                setEmail(text);
              }}
              placeholder={'Placeholders.ENTER_EMAIL'}
              label={t('Labels.common.Email') + '*'}
              error={emailError}
            />
          ) : (
            <>
              <Text
                content={t('Placeholders.ENTER_PHONE_FORM') + '*'}
                style={globalStyles.header2}
              />
              <InputPhone
                selectedCountry={selectedCountry}
                phoneNumberVal={phone}
                setPhoneNumberVal={text => {
                  setPhoneError('');
                  setPhone(text);
                }}
                countryCode={countryCode}
                setSelectedCountry={setSelectedCountry}
                error={phoneError}
              />
            </>
          )}
        </View>
      </ScrollView>
      <View style={styles.continueButtonWrapper}>
        <Button
          activeOpacity={Opacity.opacity7}
          width={Percentages.hundred}
          onPress={checkValidField}
          role={ButtonRole.primary}
          style={styles.continueButton}
          title="Buttons.ADD"
          titleStyle={styles.buttonText}
        />
      </View>
      <ActivityIndicatorComponent
        size={LoaderSize.Large}
        color={theme.colors.primary}
        visible={loadingInviteManually}
      />
    </CommonSafeAreaView>
  );
};

export default GameInvitePlayer;
