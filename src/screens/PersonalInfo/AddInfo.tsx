import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { AddInfoProps } from './types';
import Input from '@components/TextInput';
import Text from '@components/Text';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import {
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Opacity,
  Thickness,
} from '@constants/common';
import { rf } from '@utils/commonUtils';
import { createStyles } from './styles';
import { ChevronDown, ChevronUp } from '@assets/images';
import { KeyboardType } from '@enums/ENUM';
import InfoCircle from '@assets/images/info-circle';
import { useTheme } from '@styles/theme/ThemeProvider';

const AddInfo = ({
  nameVal,
  surNameVal,
  phoneNumberVal,
  countryCode,
  setName,
  setSurname,
  setPhoneNumber,
  phoneNumberError,
  onPressCode,
  isShowModal,
  maxPhoneNumberLength,
}: AddInfoProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <KeyboardAvoidView>
      <View>
        <Input
          value={nameVal}
          onChangeText={value => setName(value)}
          placeholder={'Placeholders.ENTER_FIRST_NAME'}
          label={'Labels.onboarding.Name'}
        />
        <Input
          value={surNameVal}
          onChangeText={value => setSurname(value)}
          placeholder={'Placeholders.ENTER_LAST_NAME'}
          label={'Labels.onboarding.Surname'}
        />
        <Text
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          content="Labels.onboarding.phoneNumber"
        />
        <View style={styles.rowInputWrapper}>
          <TouchableOpacity
            onPress={onPressCode}
            activeOpacity={Opacity.opacity8}>
            <View style={styles.countryCodeWrapper}>
              <Text
                content={countryCode}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontLarge2}
                style={styles.countryCodeText}
              />
              {isShowModal ? (
                <ChevronUp
                  pathStroke={theme.colors.arrowColor}
                  strokeWidth={Thickness.small2}
                  height={Dimension.xSmall1}
                  width={Dimension.xSmall1}
                />
              ) : (
                <ChevronDown
                  pathStroke={theme.colors.arrowColor}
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
              onChangeText={setPhoneNumber}
              placeholder={'Placeholders.PHONE_NUMBER'}
              parentStyle={styles.phoneInputParent}
              keyboardType={KeyboardType.PHONE_PAD}
              inputStyle={styles.phoneNumber}
              maxLength={maxPhoneNumberLength}
            />
          </View>
        </View>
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
    </KeyboardAvoidView>
  );
};
export default AddInfo;
