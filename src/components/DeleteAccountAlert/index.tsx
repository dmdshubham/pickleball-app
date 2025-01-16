import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Color, Percentages } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { openPickleballWebsite } from '@utils/authUtils';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import OnboardingFooter from '@components/Footer/Onboarding';
import { useTranslation } from 'react-i18next';
import Button from '@components/Button';

interface DeleteAccountAlertProps {
  onHandleContinue: () => void;
  onHandleCancel: () => void;
}

export const DeleteAccountAlert = ({
  onHandleContinue,
  onHandleCancel,
}: DeleteAccountAlertProps) => {
  const { t } = useTranslation();
  return (
    <View style={globalStyles.centeredView}>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Text
            style={styles.heading}
            content={t('Labels.common.deleteAccountHeading')}
          />
          <Text
            style={[globalStyles.subHeading, globalStyles.marginTop24]}
            content={t('Labels.common.deleteAccountMessage')}
          />
          <TextWrapper>
            <Text
              content={t('Labels.common.deleteAccountFooter')}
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
          <View style={styles.buttonsView}>
            <Button
              width={Percentages.percent45}
              title={t('Buttons.CANCEL')}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
              onPress={() => onHandleCancel()}
            />
            <Button
              width={Percentages.percent45}
              title={t('Buttons.CONTINUE')}
              role={ButtonRole.primary}
              color={Color.white}
              onPress={() => onHandleContinue()}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
