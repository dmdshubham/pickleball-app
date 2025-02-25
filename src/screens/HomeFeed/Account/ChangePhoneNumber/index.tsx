import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import Header from '@components/Header';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import Text from '@components/Text';
import Input from '@components/TextInput';
import {
  ButtonRole,
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  ProfileEnum,
  Steps,
  Thickness,
} from '@constants/common';
import { commonStyles } from '@styles/globalStyles';
import { useCallback, useEffect, useState } from 'react';
import {
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { styles } from './styles';
import { goBack, pop } from '@utils/navUtils';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { ChevronDown, ChevronUp, Phone } from '@assets/images';
import { useAuth } from '@redux/hooks/useAuth';
import { CountryCodeListProps } from '../../../../types/common';
import {
  countryPhoneLengthArr,
  defaultCountryObj,
} from '../../../../data/DummyDataList';
import { KeyboardType, Status } from '@enums/ENUM';
import InfoCircle from '@assets/images/info-circle';
import {
  alertBox,
  formatPhoneNumberWithCountryCode,
  rf,
} from '@utils/commonUtils';
import CountryCodePicker from '@components/CountryCodePicker';
import EnterCode from '@screens/PersonalInfo/EnterCode';
import { useTranslation } from 'react-i18next';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import StepHeader from '@components/StepHeader';
import { formattedPhoneNumber } from '@apis/Utils/utils';
import * as Localize from 'react-native-localize';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { useTheme } from '@styles/theme/ThemeProvider';

type ChangePhoneNumberRouteProps = RouteProp<
  RootStackParamList,
  'ChangePhoneNumber'
>;

const ChangePhoneNumber = () => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const route = useRoute<ChangePhoneNumberRouteProps>();
  const { getUserDetailAPI } = useGetUserDetails();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const {
    CountryCodeList,
    fetchCountryCodeList,
    dispatch,
    postSendVerificationCode,
    postConfirmVerificationCode,
  } = useAuth();
  const { updateUserDetailAPI } = useUpdateUserDetails();

  const [phoneNumberVal, setPhoneNumberVal] = useState<string>('');
  const [phoneNumberError, setPhoneNumberError] = useState<string>('');
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps>(defaultCountryObj);
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [restartTimer, setRestartTimer] = useState<boolean>(false);
  const [showOtpScreen, setShowOtpScreen] = useState<boolean>(false);

  const getCountryFromLocalize = useCallback(async () => {
    const countryShortName = Localize.getCountry();
    if (countryShortName && CountryCodeList) {
      const currentCountry = CountryCodeList?.filter(
        val => val?.abbreviation_2_digit === countryShortName,
      );
      setSelectedCountry(currentCountry[CountInt.count0]);
    }
  }, [CountryCodeList]);

  useEffect(() => {
    getCountryFromLocalize();
  }, [getCountryFromLocalize]);

  const { t } = useTranslation();

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  useEffect(() => {
    fetchCountryCodeList();
  }, []);

  const _handleOtpSend = (type: string, params?) => {
    setIsLoading(true);
    dispatch(
      postSendVerificationCode({
        phone: phoneNumberVal,
        calling_code: selectedCountry?.international_country_calling_code,
      }),
    )
      .then(res => {
        if (
          res?.meta?.requestStatus === Status.FULLFILLED &&
          type === ProfileEnum.sendOtp
        ) {
          updateUserDetailAPI(params);
          setShowOtpScreen(true);
        }
        if (
          res?.meta?.requestStatus === Status.FULLFILLED &&
          type === ProfileEnum.resendOtp
        ) {
          setRestartTimer(true);
        }
      })
      .finally(() => setIsLoading(false));
  };

  const handleConfirmOtp = () => {
    let confirmOtpParams = {
      phone: phoneNumberVal,
      calling_code: selectedCountry?.international_country_calling_code,
      code: otp.join(''),
      phone_country_id: Number(selectedCountry?.id),
    };
    setIsLoading(true);
    dispatch(postConfirmVerificationCode(confirmOtpParams))
      .then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          alertBox({
            title: t('Alert.PhoneNumberChanged'),
            message: t('Alert.PhoneNumberChangedMessage'),
            onOkClick() {
              pop(1);
            },
          });
        }
      })
      .finally(() => setIsLoading(false));
  };
  const handleChangePhoneNumber = () => {
    if (!phoneNumberVal) {
      setPhoneNumberError('InputFieldError.EMPTY_PHONE_NUMBER');
    }
    if (phoneNumberVal) {
      const userDetailsParams = {
        first_name: userData?.first_name,
        last_name: userData?.last_name,
      };
      _handleOtpSend(ProfileEnum.sendOtp, userDetailsParams);
    }
  };
  const getMaxNumberLength = useCallback(
    (code: string) => {
      const countryData = countryPhoneLengthArr.find(
        item => item.countryCode === code,
      );
      return countryData ? countryData.numberLength : Length.length15;
    },
    [countryPhoneLengthArr],
  );

  const maxNumberLength = getMaxNumberLength(
    selectedCountry?.international_country_calling_code,
  );

  const _handleToggleModal = () => {
    setShowCountryModal(false);
  };
  if (showOtpScreen) {
    return (
      <CommonSafeAreaView>
        <View style={styles.otpView}>
          <StepHeader heading="Labels.onboarding.codeSentTo" />
          <StepHeader
            heading={`${formatPhoneNumberWithCountryCode(selectedCountry?.international_country_calling_code, phoneNumberVal)}`}
          />
          <EnterCode
            onPressContinue={() => handleConfirmOtp()}
            onPressback={() => setShowOtpScreen(false)}
            otp={otp}
            setOtp={setOtp}
            resendOtp={() => _handleOtpSend(ProfileEnum.resendOtp)}
            restartTimer={restartTimer}
          />
        </View>
      </CommonSafeAreaView>
    );
  } else {
    return (
      <CommonSafeAreaView>
        <TouchableWithoutFeedback
          accessible={true}
          onPress={Keyboard.dismiss}
          style={globalStyles.flex1}>
          <View style={styles.keyboardAware}>
            <View>
              <Header title={route.params.title} goBack={goBack} />
              <ActivityIndicatorComponent visible={isLoading} />
              <View style={globalStyles.imgBgContainer}>
                <Text
                  content={
                    userData?.phone
                      ? 'Labels.myAccount.currentPhone'
                      : 'Labels.myAccount.addPhoneNumber'
                  }
                  style={[
                    globalStyles.primaryText,
                    globalStyles.marginBottom24,
                  ]}
                />
                {userData?.phone && (
                  <View
                    style={[styles.subContainer, globalStyles.marginBottom24]}>
                    <Phone />
                    <Text
                      content={`${userData?.calling_code} ${formattedPhoneNumber(userData?.phone)}`}
                      style={[globalStyles.subHeading, styles.txtStyle]}
                    />
                  </View>
                )}
                <KeyboardAvoidView>
                  <View style={styles.rowInputWrapper}>
                    <TouchableOpacity
                      onPress={() => setShowCountryModal(true)}
                      activeOpacity={Opacity.opacity8}>
                      <View style={styles.countryCodeWrapper}>
                        <Text
                          content={
                            selectedCountry?.international_country_calling_code
                          }
                          fontFamily={Fonts.workSansMedium}
                          fontSize={FontSizes.fontLarge2}
                          style={styles.countryCodeText}
                        />
                        {showCountryModal ? (
                          <ChevronUp
                            pathStroke={Color.white}
                            strokeWidth={Thickness.small2}
                            height={Dimension.xSmall1}
                            width={Dimension.xSmall1}
                          />
                        ) : (
                          <ChevronDown
                            pathStroke={Color.white}
                            strokeWidth={Thickness.small2}
                            height={Dimension.xSmall1}
                            width={Dimension.xSmall1}
                          />
                        )}
                      </View>
                    </TouchableOpacity>
                    <View style={styles.phoneInputWrapper}>
                      <Input
                        value={phoneNumberVal}
                        onChangeText={setPhoneNumberVal}
                        placeholder={'Placeholders.PHONE_NUMBER'}
                        parentStyle={styles.phoneInputParent}
                        keyboardType={KeyboardType.PHONE_PAD}
                        inputStyle={styles.phoneNumber}
                        maxLength={maxNumberLength}
                      />
                    </View>
                  </View>
                </KeyboardAvoidView>

                {phoneNumberError && !phoneNumberVal && (
                  <View style={styles.errorViewStyle}>
                    <InfoCircle />
                    <Text
                      color={Color.lightSalmonPink}
                      fontSize={FontSizes.fontSmall2}
                      fontFamily={Fonts.sfProRegular}
                      content={phoneNumberError}
                      style={styles.errorText}
                    />
                  </View>
                )}
                <Text
                  content={'Labels.onboarding.Send_Otp_Description'}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={rf(FontSizes.fontSmall2)}
                />
              </View>
            </View>
            <View style={styles.btnStyle}>
              <Button
                title={'Labels.myAccount.changePhone'}
                role={ButtonRole.primary}
                onPress={() => handleChangePhoneNumber()}
              />
            </View>
            {showCountryModal ? (
              <CountryCodePicker
                countryData={CountryCodeList}
                selectedCountryCode={val => setSelectedCountry(val)}
                onDismiss={_handleToggleModal}
                onRequestClose={_handleToggleModal}
                isVisible={showCountryModal}
              />
            ) : null}
          </View>
        </TouchableWithoutFeedback>
      </CommonSafeAreaView>
    );
  }
};
export default ChangePhoneNumber;
