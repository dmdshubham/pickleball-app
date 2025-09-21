/* eslint-disable react/display-name */
/* eslint-disable complexity */
import React, { ReactNode, forwardRef, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  ViewStyle,
  InputAccessoryView,
  Keyboard,
  Platform,
} from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  Fonts,
  Height,
  IconSize,
  InputMode,
  Length,
  Position,
  Spacing,
} from '../../constants/common';
import Icon from '../Icon';
import { commonStyles } from '../../styles/globalStyles';
import InfoCircle from '@assets/images/info-circle';
import { useTranslation } from 'react-i18next';
import { truncateText } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { useTheme } from '@styles/theme/ThemeProvider';
import Text from '@components/Text';
import { isiOS } from '@constants/platform';

interface InputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onEndEditing?: () => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  label?: string;
  additionalLabel?: string;
  error?: string;
  iconName?: string;
  handleOnPress?: () => void;
  subLabel?: string;
  belowLink?: boolean;
  rightImageComponent?: ReactNode;
  leftImageComponent?: ReactNode;
  inputStyle?: TextInputProps['style'];
  containerStyle?: ViewStyle | ViewStyle[];
  parentStyle?: ViewStyle;
}

const inputAccessoryViewID = 'doneAccessoryViewID';

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      value,
      onChangeText,
      onEndEditing,
      placeholder,
      secureTextEntry = false,
      keyboardType = 'default',
      label,
      additionalLabel,
      error,
      iconName,
      handleOnPress,
      subLabel,
      belowLink = false,
      rightImageComponent,
      leftImageComponent,
      inputStyle,
      containerStyle,
      parentStyle,
      ...props
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const [isFocused, setIsFocused] = useState(false);
    const globalStyles = commonStyles(theme);
    return (
      <View
        style={[
          belowLink
            ? styles.withLinkContainer
            : props?.fromEditProfile
              ? globalStyles.marginBottom8
              : styles.container,
          parentStyle,
        ]}>
        <View style={styles.rowCenter}>
          {label && (
            <Text
              content={t(label)}
              style={[
                styles.label,
                props?.fromEditProfile ? globalStyles.marginBottom8 : null,
              ]}
            />
          )}
          {additionalLabel && (
            <Text
              content={t(additionalLabel)}
              style={[
                styles.additionalLabel,
                props?.fromEditProfile ? globalStyles.marginBottom8 : null,
              ]}
            />
          )}
        </View>
        {subLabel && (
          <Text
            content={t(subLabel)}
            style={[
              globalStyles.secondaryText,
              { marginBottom: Spacing.small3 },
            ]}
          />
        )}
        <View
          style={[
            styles.subContainer,
            containerStyle,
            isFocused && { borderColor: theme.colors.focusBorderColor },
          ]}>
          {leftImageComponent ? (
            <View style={styles.leftIcon}>{leftImageComponent}</View>
          ) : null}
          <TextInput
            allowFontScaling={false}
            ref={ref}
            style={[styles.input, inputStyle]}
            onChangeText={onChangeText}
            onEndEditing={onEndEditing}
            value={value}
            returnKeyType={InputMode.done}
            placeholder={truncateText(t(placeholder), Length.length30)}
            placeholderTextColor={Color.dimGray}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            maxLength={Length.length200}
            multiline={props.multiline}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            inputAccessoryViewID={
              Platform.OS === 'ios' && props.multiline
                ? inputAccessoryViewID
                : undefined
            }
            {...props}
          />
          {isiOS && props.multiline && (
            <InputAccessoryView nativeID={inputAccessoryViewID}>
              <View style={styles.keyboardHeader}>
                <TouchableOpacity
                  onPress={() => Keyboard.dismiss()}
                  style={styles.keyboardDoneButton}>
                  <Text
                    content={'Buttons.DONE'}
                    style={styles.keyboardDoneText}
                  />
                </TouchableOpacity>
              </View>
            </InputAccessoryView>
          )}
          <TouchableOpacity
            onPress={handleOnPress}
            style={styles.iconContainer}>
            {iconName && (
              <Icon
                iconName={iconName}
                color={theme.colors.iconColor}
                size={IconSize.medium4}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleOnPress}
            style={styles.iconContainer}>
            {rightImageComponent ? rightImageComponent : null}
          </TouchableOpacity>
        </View>
        {error && (
          <View style={styles.errorViewStyle}>
            <InfoCircle />
            <Text content={t(error)} style={styles.errorText} />
          </View>
        )}
      </View>
    );
  },
);

const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      marginBottom: Spacing.large3,
    },
    withLinkContainer: {
      marginBottom: Spacing.medium2,
    },
    subContainer: {
      position: Position.relative,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      height: Dimension.xSmall3,
    },
    label: {
      marginBottom: Spacing.small3,
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    additionalLabel: {
      marginBottom: Spacing.small3,
      color: theme.colors.primary,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    leftIcon: {
      marginRight: Spacing.small4,
    },
    input: {
      flex: Spacing.xSmall1,
      borderBottomWidth: Dimension.xxxxSmall2,
      borderBottomColor: Color.dimGray,
      paddingVertical: Spacing.xxSmall,
      color: theme.colors.text,
      alignItems: Alignment.center,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontLarge2,
      height: Height.height50,
    },
    errorText: {
      color: Color.lightSalmonPink,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.sfProRegular,
      marginLeft: Spacing.small3,
    },
    iconContainer: {
      position: Position.absolute,
      paddingHorizontal: Spacing.medium1,
      right: Spacing.xSmall1,
    },
    errorViewStyle: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.medium4,
    },
    keyboardHeader: {
      backgroundColor: Color.white,
      padding: Spacing.small4,
      alignItems: Alignment.flex_end,
    },
    keyboardDoneButton: {
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.small3,
    },
    keyboardDoneText: {
      color: Color.darkBlue,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interSemiBold,
    },
    rowCenter: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
  });

export default Input;
