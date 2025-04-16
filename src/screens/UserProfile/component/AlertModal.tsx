import React from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { AlertModalProps } from './types';
import ModalView from '@components/ModalView';
import { Buttons } from '@constants/labels';

const AlertModal = ({
  isSheetVisible,
  setSheetVisible,
  alertFor,
  unfollowUser,
  blockUser,
  reportUser,
  title = '',
  subTitle = '',
  titleStyle = {},
  subTitleStyle = {},
  isCancel = true,
  btnTitle = Buttons.SUBMIT,
  btnStyle = {},
  onPressBtn = () => {},
}: AlertModalProps) => {
  const { t } = useTranslation();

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
                          alertFor.toLowerCase(),
                        )
                  }
                  style={[styles.alertText, titleStyle]}
                />

                {subTitle ? (
                  <Text
                    content={subTitle}
                    style={[styles.alertText, subTitleStyle]}
                  />
                ) : (
                  subTitle
                )}

                {isCancel ? (
                  <View style={styles.btnLogin}>
                    <Button
                      onPress={() => setSheetVisible(false)}
                      width={Percentages.percent45}
                      title={'Buttons.CANCEL'}
                      role={ButtonRole.transparentContainerYellow}
                      color={Color.white}
                    />
                    <TextWrapper style={styles.spacing16} />
                    <Button
                      onPress={() =>
                        alertFor === t('Labels.contacts.block') ||
                        alertFor === t('Labels.contacts.unBlock')
                          ? blockUser()
                          :  alertFor === t('Labels.contacts.report') ?
                          reportUser && reportUser()
                          : unfollowUser()
                      }
                      width={Percentages.percent45}
                      color={Color.chineseBlack}
                      title={alertFor}
                      role={ButtonRole.primary}
                    />
                  </View>
                ) : (
                  <Button
                    onPress={onPressBtn}
                    width={Percentages.percent45}
                    color={Color.chineseBlack}
                    title={btnTitle}
                    role={ButtonRole.primary}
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
