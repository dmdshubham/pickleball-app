import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  TextInput,
  Keyboard,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  Timeout,
} from '@constants/common';
import { rf } from '@utils/commonUtils';
import Button from '@components/Button';
import { KeyboardType, NativeEventKeyType, TimerValue } from '@enums/ENUM';
import { createStyles } from './styles';
import { EnterCodeProps } from './types';
import { useIsFocused } from '@react-navigation/native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';

const EnterCode = ({
  onPressContinue,
  onPressback,
  otp,
  setOtp,
  resendOtp,
  restartTimer,
}: EnterCodeProps) => {
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [timer, setTimer] = useState<number>(TimerValue.SECOND_60);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const isFocused = useIsFocused();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  const handleKeyPress = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (
      event.nativeEvent.key === NativeEventKeyType.BACKSPACE &&
      index > Length.length0 &&
      !otp[index]
    ) {
      inputRefs.current[index - Length.length1]?.focus();
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < Length.length5) {
      inputRefs.current[index + Length.length1]?.focus();
    }
    if (index === Length.length5 && text) {
      Keyboard.dismiss();
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timer > Length.length0) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer - Length.length1);
      }, TimerValue.MILISECOND_1);
    } else if (timer === Length.length0) {
      setIsRunning(false);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, timer]);

  const resetTimer = useCallback(() => {
    resendOtp();
  }, []);

  useEffect(() => {
    if (restartTimer) {
      setTimer(TimerValue.SECOND_60);
      setIsRunning(true);
    }
  }, [restartTimer]);

  const continueBtnRole =
    otp.join('').length === Length.length6
      ? ButtonRole.primary
      : ButtonRole.default;

  useEffect(() => {
    if (isFocused) {
      setTimeout(() => {
        inputRefs.current[CountInt.count0]?.focus();
      }, Timeout.timeout100);
    }
  }, [isFocused]);
  return (
    <View style={styles.enterCodeContainer}>
      <View style={styles.topContainer}>
        <View style={styles.otpContainer}>
          {otp?.map((digit, index) => (
            <TextInput
              allowFontScaling={false}
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              value={digit}
              onChangeText={text => handleOtpChange(text, index)}
              onKeyPress={event => handleKeyPress(event, index)}
              keyboardType={KeyboardType.NUMBER_PAD}
              maxLength={1}
              style={styles.otpInput}
              autoFocus={index === Length.length0} // Auto-focus on the first input
            />
          ))}
        </View>
        {timer > Length.length0 ? (
          <Text
            content={'Labels.onboarding.codeArriveWithin'}
            additionalText={String(timer) + ' ' + 'Seconds'}
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontSmall2)}
            style={styles.codeArriveText}
          />
        ) : null}
        <View style={styles.bottomTextWrapper}>
          <Text
            content={'Labels.onboarding.didNotReceiveCode'}
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontSmall2)}
            color={theme.colors.text}
          />
          <Text
            onPress={resetTimer}
            content={'Labels.onboarding.sendAgainCode'}
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontSmall2)}
            color={theme.colors.linkColor}
          />
        </View>
      </View>
      <View style={styles.continueButtonWrapper}>
        <Button
          style={styles.continueButton}
          role={continueBtnRole}
          color={theme.colors.textActive}
          onPress={onPressContinue}
          title={'Labels.onboarding.continue'}
        />
        <Text
          style={styles.backButtonText}
          content="Labels.onboarding.back"
          onPress={onPressback}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontSmall4)}
          color={theme.colors.linkColor}
        />
      </View>
    </View>
  );
};

export default EnterCode;
