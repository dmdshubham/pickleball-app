import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { FontSizes, Fonts } from '@constants/common';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';

const AddPlayers = ({}) => {
  const { t } = useTranslation();
  const [eventName, setEventName] = useState('');

  const checkNextButton = () => {};

  return (
    <CommonSafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            content={'Labels.scramble.scrambleTitle'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge4}
            style={styles.setLoc}
          />

          <Text
            content={'Tournament A'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.setDesc}
          />
        </ScrollView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            style={styles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.NEXT'}
            role={checkNextButton()}
            onBackPress={() => goBack()}
            //   onNextPress={onClickNext}
            //   isNextDisable={isButtonDisabled}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default AddPlayers;
