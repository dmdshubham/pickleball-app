import React, { FunctionComponent } from 'react';
import LottieView from 'lottie-react-native';
import { Color, windowHeight, windowWidth } from '@constants/common';

interface Props {
  onFinish: (param: boolean) => void;
}

const SplashScreen: FunctionComponent<Props> = ({ onFinish }) => {
  return (
    <LottieView
      source={require('@assets/animated/gamemaker-lottie.json')}
      style={{
        width: windowWidth,
        height: windowHeight,
        backgroundColor: Color.white,
      }}
      autoPlay
      loop={false}
      onAnimationFinish={() => onFinish(true)}
    />
  );
};

export default SplashScreen;
