import React from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FlexDirection, Percentages, Position, Spacing } from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels } from '../../../constants/labels';
import { ArrowRight, BG_SUCCESS_IMAGE, PlusBlack, PlusWhite } from '../../../assets/images';
import { isiOS } from '@constants/platform';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const FinalSuccess = () => {
  const navigation = useNavigation<NavigationProp>();
 
  const handleNewGroup = () => {
    // functionality will be apply in other PR
  };
 
  const handleNewGame = () => {
    // functionality will be apply in other PR
  };

  const handleExploreApp = () => {
    // functionality will be apply in other PR
  };
 
  return (
    <ImageBackground image={BG_SUCCESS_IMAGE} shadow={'0.5'}>
      <View style={styles.modalView}>
        <Text content={Labels.onboarding.You_All_Set} style={globalStyles.primaryText}/>
        <Text content={Labels.onboarding.Now_You_Can} style={globalStyles.subHeading}/>
        <View style={styles.btnLogin}>
          <Button
            onPress={handleNewGroup}
            sideImageComponent={<PlusWhite/>}
            width={Percentages.percent45}
            title={Buttons.NEW_GROUP}
            role={ButtonRole.transparentContainerActive}
            color={Color.white}
          />
          <TextWrapper style={styles.spacing16}/>
          <Button
            onPress={handleNewGame}
            sideImageComponent={<PlusBlack/>}
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={Buttons.NEW_GAME}
            role={ButtonRole.primary}
          />
          <TextWrapper style={styles.spacingBtns}/>
        </View>
        <Button
          onPress={handleExploreApp}
          rightImageComponent={<ArrowRight/>}
          width={Percentages.hundred}
          title={Buttons.EXPLORE_APP}
          role={ButtonRole.transparentContainerYellowWithRightIcon}
          color={Color.white}
        />

      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  modalView: {
    width: Percentages.percent85,
    backgroundColor: Color.black,
    position: Position.absolute,
    alignSelf: Alignment.center,
    bottom: isiOS ? Spacing.large4 : Spacing.xxxxLarge2,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    borderRadius: Spacing.medium4
  },
  btnLogin: {
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    marginVertical: Spacing.medium4
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  spacingBtns: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xxSmall
  },
 
});

export default FinalSuccess;
