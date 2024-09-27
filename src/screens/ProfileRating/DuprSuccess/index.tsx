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
import { replace } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const DuprSuccess = () => {
  const handleContinue = () => {
    replace(FINAL_RATINGS);
  };

  return (
    <CommonSafeAreaView>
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
    </CommonSafeAreaView>
  );
};

export default DuprSuccess;
