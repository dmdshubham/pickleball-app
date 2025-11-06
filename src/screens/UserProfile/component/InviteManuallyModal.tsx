import React, { useEffect, useState } from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, CountInt, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { ManualInviteModalProps } from './types';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import { isEmailValid } from '@utils/authUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import globalStyles from '@styles/globalStyles';
import InputPhone from '@screens/HomeFeed/YourProfile/PersonalDetails/InputPhone';
import { CountryCodeListProps } from '@types/common';
import { useAuth } from '@redux/hooks/useAuth';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { ManualInviteApiProps } from '../types';
import LineSeparator from './LineSeparator';
import ModalView from '@components/ModalView';

const InviteManuallyModal = ({
  isSheetVisible,
  setSheetVisible,
  manualInvite,
}: ManualInviteModalProps) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [emailError, setemailError] = useState('');
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps | null>(null);
  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const [phone, setPhone] = useState<string>('');
  const [phoneError, setPhoneError] = useState('');
  const { userData } = useGetUserDetails();
  const { theme } = useTheme();
  const styles = createStyles(theme);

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
    setEmail('');
    setPhone('');
    setemailError('');
    setPhoneError('');
    setSheetVisible(false);
  };

  const handleSubmit = () => {
    const params: ManualInviteApiProps = {
      phone: phone?.trim(),
      phone_country_id: selectedCountry?.id,
      email: email?.trim(),
    };
    manualInvite(params);
    clearStateData();
  };

  const handleEmailInput = (mail: string) => {
    setEmail(mail);
    if (mail?.trim() !== '' && !isEmailValid(mail)) {
      setemailError(t('InputFieldError.VALID_EMAIL'));
    } else {
      setemailError('');
    }
  };

  const handlePhoneInput = (text: string) => {
    setPhone(text);
    if (text.trim() !== '' && text?.trim()?.length <= CountInt.count6) {
      setPhoneError(t('InputFieldError.VALID_PHONE_ERROR'));
    } else {
      setPhoneError('');
    }
  };

  const isPhoneValid = () => {
    return phone.trim() !== '' && phone?.trim()?.length > CountInt.count6;
  };

  const isEmailValidAndNotBlank = () => {
    return email?.trim() !== '' && isEmailValid(email);
  };

  const isFormValid = () => {
    if (email?.trim() !== '' && phone?.trim() !== '') {
      return isEmailValidAndNotBlank() && isPhoneValid();
    }
    return isEmailValidAndNotBlank() || isPhoneValid();
  };

  return (
    <ModalView
      transparent
      visible={isSheetVisible}
      animationType="fade"
      showBlurBackground
      onRequestClose={clearStateData}>
      <TouchableWithoutFeedback onPress={clearStateData}>
        <View style={styles.overlay}>
          <View style={styles.bottomSheet}>
            <Text
              content={t('Labels.exploreScreen.inviteManually')}
              style={styles.alertText}
            />
            <Text
              content={t('Labels.exploreScreen.invitebyMail')}
              style={styles.reportDescriptionText}
            />
            {/* COMMENTED FOR NOW DUE TO BE DEPENDED */}
            {/* <>
              <Text
                content={t('Placeholders.ENTER_PHONE_FORM')}
                style={globalStyles.header2}
              />
              <InputPhone
                selectedCountry={selectedCountry}
                phoneNumberVal={phone}
                setPhoneNumberVal={handlePhoneInput}
                setSelectedCountry={setSelectedCountry}
                error={phoneError}
              />
            </>
            <LineSeparator label={t('Labels.brackets.andNor')} /> */}
            <InputBox
              value={email}
              onChangeText={handleEmailInput}
              placeholder={'Placeholders.ENTER_EMAIL'}
              label={'Labels.common.Email'}
              error={emailError}
            />

            <View style={styles.btnLogin}>
              <Button
                onPress={clearStateData}
                width={Percentages.percent45}
                title={'Buttons.CANCEL'}
                role={ButtonRole.transparentContainerYellow}
              />
              <TextWrapper style={styles.spacing16} />
              <Button
                onPress={handleSubmit}
                width={Percentages.percent45}
                color={Color.chineseBlack}
                title={'Buttons.SEND'}
                disabled={!isFormValid()}
                role={!isFormValid() ? ButtonRole.default : ButtonRole.primary}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default InviteManuallyModal;
