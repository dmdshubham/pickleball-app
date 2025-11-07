import { ScrollView, View } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from '../GameEditPlayer/styles';
import Header from '@components/Header';
import Text from '@components/Text';
import { ButtonRole, CountInt, Percentages } from '@constants/common';
import Button from '@components/Button';
import { useEffect, useState } from 'react';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import { checkValidFieldInvite } from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';
import DynamicRadioButton from '@components/RadioButton';
import { editUserOptions } from '../../../data/DummyDataList';
import { CrossIcon } from '@assets/images';
import InputPhone from '@screens/HomeFeed/YourProfile/PersonalDetails/InputPhone';
import { CountryCodeListProps } from '@types/common';
import { t } from 'i18next';
import { useAuth } from '@redux/hooks/useAuth';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { ManualInviteApiProps } from '@screens/UserProfile/types';
import TextWrapper from '@components/TextWrapper';
import ModalView from '@components/ModalView';
import { ManualInviteModalProps } from '@screens/UserProfile/component/types';

const FriendInvitePlayer = ({
  isSheetVisible,
  setSheetVisible,
  manualInvite,
}: ManualInviteModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const { userData } = useGetUserDetails();

  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [inputType, setInputType] = useState<string>('email');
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

  const clearStateData = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setFirstNameError('');
    setLastNameError('');
    setEmailError('');
    setPhoneError('');
    setSheetVisible(false);
  };

  const handleContinue = () => {
    const params: ManualInviteApiProps = [
      {
        first_name: firstName?.trim(),
        last_name: lastName?.trim(),
        phone: phone?.trim(),
        phone_country_id: selectedCountry?.id,
        email: email?.trim(),
        source: '1',
      },
    ];
    manualInvite(params);
    clearStateData();
  };

  return (
    <ModalView
      transparent
      visible={isSheetVisible}
      animationType="slide"
      onRequestClose={clearStateData}>
      <View style={styles.parentViewStyle}>
        <Header
          title="Labels.exploreScreen.inviteManually"
          titleStyle={styles.headerTitleStyle}
          isShowLeftArrow={false}
          goBack={() => {}}
          rightElement={<CrossIcon color={theme.colors.text} />}
          onPressRightText={clearStateData}
        />
        <ScrollView>
          <View style={styles.parentContainerStyle}>
            <View style={globalStyles.marginBottom18} />
            <InputBox
              value={firstName}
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
              value={lastName}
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
                  setInputType(`${item.id}`);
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
                  setSelectedCountry={setSelectedCountry}
                  error={phoneError}
                />
              </>
            )}
          </View>
        </ScrollView>
        <View style={styles.continueButtonWrapper}>
          <View style={styles.btnLogin}>
            <Button
              onPress={clearStateData}
              width={Percentages.percent45}
              title={'Buttons.CANCEL'}
              role={ButtonRole.transparentContainerYellow}
            />
            <TextWrapper style={styles.spacing16} />
            <Button
              onPress={() =>
                checkValidFieldInvite({
                  firstName,
                  lastName,
                  email,
                  phone,
                  setFirstNameError,
                  setLastNameError,
                  setEmailError,
                  setPhoneError,
                  handleContinue,
                })
              }
              width={Percentages.percent45}
              color={theme.colors.primary}
              title={'Buttons.SEND'}
              role={ButtonRole.primary}
            />
          </View>
        </View>
      </View>
    </ModalView>
  );
};

export default FriendInvitePlayer;
