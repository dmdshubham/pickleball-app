import React from 'react';
import { ScrollView, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { ButtonRole, Color } from '@constants/common';
import ImageBackground from '@components/ImageBackground';
import Button from '@components/Button';
import { Buttons, Labels } from '@constants/labels';
import { FINAL_RATINGS } from '@constants/screens';
import { styles } from './styles';
import DuprRatingCard from '../DuprRatingCard';
import { navigate } from '@utils/navUtils';

const DuprSuccess = () => {
  const handleContinue = () => {
    navigate(FINAL_RATINGS);
  };

  return (
    <ImageBackground>
      <ScrollView style={[globalStyles.flex1, styles.container]}>
        <DuprRatingCard />
        <View style={styles.bottomCard}>
          <View style={styles.verticalSpacing}>
            <View style={styles.bottomCardWidht}>
              <Text
                content={Labels.ratings.Dupr_Success_Msg}
                style={styles.duprSuccessText}
              />
            </View>
            <Text
              content={Labels.ratings.Setup_Ac_Note}
              style={styles.continueNote}
            />
          </View>
          <Button
            onPress={handleContinue}
            title={Buttons.CONTINUE}
            role={ButtonRole.primary}
            color={Color.arcticLime}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default DuprSuccess;
