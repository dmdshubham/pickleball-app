import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../components/ImageBackground';
import Button from '../../components/Button';
import globalStyles from '../../styles/globalStyles';
import Text from '../../components/Text';
import {
  ButtonRole,
  Color,
  Opacity,
  Percentages,
} from '../../constants/common';
import TextWrapper from '../../components/TextWrapper';
import { Buttons, Labels } from '../../constants/labels';
import {
  ArrowRight,
  LOST_GAME,
  PlusBlack,
  PlusWhite,
} from '../../assets/images';
import { styles } from './styles';
import { BOTTOM_TAB, CREATE_GROUP, CREATE_NEW_GAME, FINAL_SUCCESS } from '@constants/screens';
import { navigate, reset } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const FinalSuccess = () => {
  const userProps = useUserTrackingProps();

  const handleNewGroup = () => {
    navigate(CREATE_GROUP)
  };

  const handleNewGame = () => {
    navigate(CREATE_NEW_GAME);
  };

  const handleExploreApp = () => {
    reset(BOTTOM_TAB);
    amplitudeTrackEvent(amplitudeEvents.EXPLORE_PICKLEBALL, userProps, {
      screenName: FINAL_SUCCESS,
    });
  };

  return (
    <ImageBackground
      image={LOST_GAME}
      startShadow={Opacity.opacity1}
      shadow={Opacity.opacity10}>
      <View style={styles.modalView}>
        <Text
          content={'Labels.onboarding.You_All_Set'}
          style={globalStyles.primaryText}
        />
        <Text
          content={'Labels.onboarding.Now_You_Can'}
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
          title={'Buttons.EXPLORE_APP'}
          role={ButtonRole.transparentContainerYellowWithRightIcon}
          color={Color.white}
        />
      </View>
    </ImageBackground>
  );
};

export default FinalSuccess;
