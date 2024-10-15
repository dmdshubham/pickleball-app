import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../components/ImageBackground';
import Button from '../../components/Button';
import globalStyles from '../../styles/globalStyles';
import Text from '../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { ButtonRole, Color, Percentages } from '../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigationTypes';
import TextWrapper from '../../components/TextWrapper';
import { Buttons, Labels } from '../../constants/labels';
import {
  ArrowRight,
  BG_SUCCESS_IMAGE,
  PlusBlack,
  PlusWhite,
} from '../../assets/images';
import { styles } from './styles';
import { BOTTOM_TAB, CREATE_NEW_GAME } from '@constants/screens';
import { navigate, replace } from '@utils/navUtils';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const FinalSuccess = () => {
  const navigation = useNavigation<NavigationProp>();

  const handleNewGroup = () => {
    // functionality will be apply in other PR
  };

  const handleNewGame = () => {
    navigate(CREATE_NEW_GAME)
  };

  const handleExploreApp = () => {
    replace(BOTTOM_TAB);
  };

  return (
    <ImageBackground image={BG_SUCCESS_IMAGE} shadow={'0.5'}>
      <View style={styles.modalView}>
        <Text
          content={Labels.onboarding.You_All_Set}
          style={globalStyles.primaryText}
        />
        <Text
          content={Labels.onboarding.Now_You_Can}
          style={globalStyles.subHeading}
        />
        {/* TIME BEING DISABLING THIS UI BUTTONS */}
        {/* <View style={styles.btnLogin}>
          <Button
            onPress={handleNewGroup}
            sideImageComponent={<PlusWhite />}
            width={Percentages.percent48}
            title={Buttons.NEW_GROUP}
            role={ButtonRole.transparentContainerActive}
            color={Color.white}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            onPress={handleNewGame}
            sideImageComponent={<PlusBlack />}
            width={Percentages.percent48}
            color={Color.chineseBlack}
            title={Buttons.NEW_GAME}
            role={ButtonRole.primary}
          />
          <TextWrapper style={styles.spacingBtns} />
        </View> */}
        <TextWrapper style={styles.spacingBtns} />
        <Button
          onPress={handleExploreApp}
          rightImageComponent={<ArrowRight />}
          width={Percentages.hundred}
          title={Buttons.EXPLORE_APP}
          role={ButtonRole.transparentContainerYellowWithRightIcon}
          color={Color.white}
        />
      </View>
    </ImageBackground>
  );
};

export default FinalSuccess;
