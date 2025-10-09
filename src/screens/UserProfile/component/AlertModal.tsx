import React from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { AlertModalProps } from './types';
import ModalView from '@components/ModalView';
import { Buttons } from '@constants/labels';
import { useTheme } from '@styles/theme/ThemeProvider';

const AlertModal = ({
  isSheetVisible,
  setSheetVisible,
  alertFor,
  unfollowUser,
  blockUser,
  followUser,
  title = '',
  subTitle = '',
  titleStyle = {},
  subTitleStyle = {},
  isCancel = true,
  btnTitle = Buttons.SUBMIT,
  btnStyle = {},
  isPrimaryBtn = true,
  onPressBtn = () => {},
}: AlertModalProps) => {
  const { t } = useTranslation();
  const handleOnPress = () => {
    alertFor === 'Buttons.YES'
      ? followUser && followUser()
      : alertFor === t('Labels.contacts.block') ||
          alertFor === t('Labels.contacts.unBlock')
        ? blockUser()
        : unfollowUser && unfollowUser();
  };
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ModalView
      transparent
      visible={isSheetVisible}
      animationType="fade"
      showBlurBackground
      onRequestClose={() => setSheetVisible(false)}>
      <TouchableWithoutFeedback onPress={() => setSheetVisible(false)}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <View>
                <Text
                  content={
                    title
                      ? title
                      : t('Labels.contacts.confirmAction').replace(
                          '{action}',
                          alertFor?.toLowerCase(),
                        )
                  }
                  style={[styles.alertText, titleStyle]}
                />

                {subTitle ? (
                  <Text
                    content={subTitle}
                    style={[styles.alertSubText, subTitleStyle]}
                  />
                ) : null}

                {isCancel ? (
                  <View style={styles.btnLogin}>
                    <Button
                      onPress={() => setSheetVisible(false)}
                      width={Percentages.percent45}
                      title={'Buttons.CANCEL'}
                      role={ButtonRole.transparentContainerYellow}
                      color={theme.colors.textActive}
                    />
                    <TextWrapper style={styles.spacing16} />
                    <Button
                      onPress={() => handleOnPress()}
                      width={Percentages.percent45}
                      color={theme.colors.background}
                      title={alertFor}
                      role={ButtonRole.primary}
                    />
                  </View>
                ) : (
                  <Button
                    onPress={onPressBtn}
                    width={Percentages.percent45}
                    color={theme.colors.background}
                    title={btnTitle}
                    role={
                      isPrimaryBtn ? ButtonRole.primary : ButtonRole.default
                    }
                    style={btnStyle}
                  />
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default AlertModal;
