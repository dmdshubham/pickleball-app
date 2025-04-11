import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import {
  ButtonRole,
  Color,
  Percentages,
  Radius,
  Spacing,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { openPickleballWebsite } from '@utils/authUtils';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { styles } from './styles';
import { useTranslation } from 'react-i18next';
import Button from '@components/Button';
import { BlurView } from '@react-native-community/blur';
import { BlurTypeEnum } from '@enums/ENUM';

interface DeleteAccountAlertProps {
  onHandleContinue: (buttonName: string) => void;
  onHandleCancel: () => void;
  isDeleted?: boolean;
}

export const DeleteAccountAlert = ({
  onHandleContinue,
  onHandleCancel,
  isDeleted,
}: DeleteAccountAlertProps) => {
  const { t } = useTranslation();
  return (
    <BlurView
      style={StyleSheet.absoluteFill}
      blurType={BlurTypeEnum.LIGHT}
      blurAmount={Radius.radius30}
      reducedTransparencyFallbackColor={
        globalStyles.blurBackground.backgroundColor
      }>
      <View style={[globalStyles.centeredView, globalStyles.blurBackground]}>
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
                  style={globalStyles.subHeading}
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
                  color={Color.white}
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
    </BlurView>
  );
};
