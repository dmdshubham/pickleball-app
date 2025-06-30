import React from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  FlexDirection,
  Opacity,
  Percentages,
  Radius,
} from '@constants/common';
import Button from '@components/Button';
import { createStyles } from './styles';
import { CommonAlertModalProps } from './types';
import { BlurView } from '@react-native-community/blur';
import { ANIMATION_TYPE } from '@constants/enum';
import { BlurTypeEnum } from '@enums/ENUM';
import { Toast } from '@utils/toastProvider';
import { useTheme } from '@styles/theme/ThemeProvider';

const CommonAlertModal = ({
  isSheetVisible,
  setSheetVisible,
  content,
  showBlurBackground = false,
  buttonDirection,
  onPressFilledButton,
  onPressTransparentButton,
  filledButtonTitle,
  transparentButtonTitle,
  hideTextContent,
  children,
  hideTransparentButton,
  onToastHide,
  toastMessage,
  isShowToast,
  contentStyle,
  modalContainerStyle,
  buttonContainerStyle,
  blurBackgroundColor,
  filledButtonStyle,
  hideFilledButton,
  transparentButtonStyle,
  transparentButtonTitleStyle,
  disableOutsideClick = false,
}: CommonAlertModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <Modal
      transparent
      visible={isSheetVisible}
      animationType={ANIMATION_TYPE.FADE}
      onRequestClose={() => setSheetVisible(false)}>
      <TouchableWithoutFeedback
        onPress={() => {
          if (!disableOutsideClick) {
            setSheetVisible(false);
          }
        }}>
        <View style={styles.overlay}>
          {isShowToast && onToastHide && toastMessage && (
            <Toast onHide={onToastHide} message={toastMessage} />
          )}
          <TouchableWithoutFeedback
            onPress={() => {
              if (!disableOutsideClick) {
                setSheetVisible(false);
              }
            }}>
            <View style={styles.blurContainer}>
              {showBlurBackground ? (
                <BlurView
                  style={[
                    styles.blurViewStyle,
                    {
                      backgroundColor: blurBackgroundColor,
                    },
                  ]}
                  blurType={BlurTypeEnum.DARK}
                  blurAmount={Radius.radius5}
                  reducedTransparencyFallbackColor={Color.white}
                />
              ) : null}
              <View style={[styles.bottomSheet, modalContainerStyle]}>
                <View>
                  {!hideTextContent ? (
                    <Text
                      content={content}
                      style={[styles.alertText, contentStyle]}
                    />
                  ) : null}
                  {children}
                  <View
                    style={[
                      styles.btnLogin,
                      buttonDirection === FlexDirection.column
                        ? styles.buttonColumnContainer
                        : null,
                      buttonContainerStyle,
                    ]}>
                    {!hideTransparentButton ? (
                      <Button
                        activeOpacity={Opacity.opacity7}
                        onPress={() => {
                          if (onPressTransparentButton) {
                            onPressTransparentButton();
                          }
                        }}
                        width={
                          buttonDirection === FlexDirection.column
                            ? Percentages.hundred
                            : Percentages.percent45
                        }
                        title={
                          transparentButtonTitle
                            ? transparentButtonTitle
                            : 'Buttons.CANCEL'
                        }
                        role={ButtonRole.transparentContainerYellow}
                        color={theme.colors.textActive}
                        style={transparentButtonStyle}
                        titleStyle={transparentButtonTitleStyle}
                      />
                    ) : null}
                    {!hideFilledButton && (
                      <Button
                        activeOpacity={Opacity.opacity7}
                        onPress={() =>
                          onPressFilledButton && onPressFilledButton()
                        }
                        width={
                          buttonDirection === FlexDirection.column
                            ? Percentages.hundred
                            : Percentages.percent45
                        }
                        color={Color.chineseBlack}
                        title={
                          filledButtonTitle
                            ? filledButtonTitle
                            : 'Buttons.CONTINUE'
                        }
                        role={ButtonRole.primary}
                        style={[
                          buttonDirection === FlexDirection.column &&
                            styles.filledButtonStyle,
                          filledButtonStyle,
                        ]}
                      />
                    )}
                  </View>
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CommonAlertModal;
