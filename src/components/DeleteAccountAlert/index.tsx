import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Color, Percentages, Spacing } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { openPickleballWebsite } from '@utils/authUtils';
import React from 'react';
import { View } from 'react-native';
import { createStyles } from './styles';
import { useTranslation } from 'react-i18next';
import Button from '@components/Button';
import ModalView from '@components/ModalView';
import { useTheme } from '@styles/theme/ThemeProvider';

interface DeleteAccountAlertProps {
  onHandleContinue: (buttonName: string) => void;
  onHandleCancel: () => void;
  isDeleted?: boolean;
  visible?: boolean;
}

export const DeleteAccountAlert = ({
  onHandleContinue,
  onHandleCancel,
  isDeleted,
  visible,
}: DeleteAccountAlertProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ModalView
      transparent
      visible={visible}
      animationType="fade"
      showBlurBackground
      onRequestClose={() => onHandleCancel()}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.subContainer}>
            <Text
              style={styles.heading}
              content={
                isDeleted
                  ? 'Labels.myAccount.accountDeleted'
                  : 'Labels.common.deleteAccountHeading'
              }
            />
            {isDeleted ? (
              <TextWrapper>
                <Text
                  content={t('Labels.myAccount.accountDeletedMsg')}
                  style={styles.subHeading}
                  links={[
                    {
                      text: t('Labels.common.pickleballUrl'),
                      onPress: openPickleballWebsite,
                      style: { color: Color.arcticLime },
                    },
                    {
                      text: t('Labels.common.pickleballUrl'),
                      onPress: openPickleballWebsite,
                      style: { color: Color.arcticLime },
                    },
                  ]}
                />
              </TextWrapper>
            ) : (
              <Text
                style={[styles.subHeading, globalStyles.marginTop24]}
                content={'Labels.common.deleteAccountMessage'}
              />
            )}
            <View
              style={[
                styles.buttonsView,
                { marginTop: isDeleted ? Spacing.xxSmall : Spacing.large3 },
              ]}>
              {!isDeleted ? (
                <Button
                  width={Percentages.percent45}
                  title={'Buttons.CANCEL'}
                  role={ButtonRole.transparentContainerYellow}
                  color={theme.colors.textActive}
                  onPress={onHandleCancel}
                  titleStyle={styles.btnStyle}
                />
              ) : null}
              <Button
                width={isDeleted ? Percentages.hundred : Percentages.percent45}
                title={isDeleted ? 'Labels.myAccount.OK' : 'Buttons.CONTINUE'}
                role={ButtonRole.primary}
                onPress={() =>
                  onHandleContinue(
                    isDeleted ? 'Labels.myAccount.OK' : 'Buttons.CONTINUE',
                  )
                }
                titleStyle={styles.btnStyle}
              />
            </View>
          </View>
        </View>
      </View>
    </ModalView>
  );
};
