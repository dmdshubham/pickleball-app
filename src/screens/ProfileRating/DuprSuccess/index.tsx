import React from 'react';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { ButtonRole, Color } from '@constants/common';
import ImageBackground from '@components/ImageBackground';
import Button from '@components/Button';
import { Buttons, Labels } from '@constants/labels';
import { useNavigation } from '@react-navigation/native';
import { FINAL_RATINGS } from '@constants/screens';
import { styles } from './styles';
import DuprRatingCard from '../DuprRatingCard';

const DuprSuccess = () => {
  const navigation = useNavigation();

  const handleContinue = () => {
    navigation.navigate(FINAL_RATINGS);
  };

  return (
    <ImageBackground>
      <View style={[globalStyles.flex1, styles.container]}>
        <DuprRatingCard />
        <View style={styles.bottomCard}>
          <View style={{ marginVertical: 24 }}>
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
      </View>
    </ImageBackground>
  );
};

export default DuprSuccess;
