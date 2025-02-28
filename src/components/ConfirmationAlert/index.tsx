import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { ConfirmationAlertProps } from './types';

export const ConfirmationAlert = ({
  heading,
  message,
  footerText,
  links = [],
  cancelText,
  continueText,
  onHandleCancel,
  onHandleContinue,
}: ConfirmationAlertProps) => {
  const { t } = useTranslation();

  return (
    <View>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Text style={styles.heading} content={t(heading)} />
          <Text style={[globalStyles.marginTop24]} content={t(message)} />
          
          {footerText && (
            <TextWrapper>
              <Text content={t(footerText)} style={[globalStyles.subHeading,globalStyles.marginTop24]} links={links} />
            </TextWrapper>
          )}

          <View style={[styles.buttonsView,globalStyles.marginTop24]}>
            <Button
              width={Percentages.percent45}
              title={t(cancelText)}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
              onPress={onHandleCancel}
            />
            <Button
              width={Percentages.percent45}
              title={t(continueText)}
              role={ButtonRole.primary}
              onPress={onHandleContinue}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
