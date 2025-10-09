import React, { FunctionComponent } from 'react';
import LottieView from 'lottie-react-native';
import { View } from 'react-native';
import styles from './styles';
import PoweredByPickleball from './FooterView';
interface Props {
  onFinish: (param: boolean) => void;
}

const SplashScreen: FunctionComponent<Props> = ({ onFinish }) => {
  return (
    <View style={styles.container}>
      <LottieView
        source={require('@assets/animated/gamemaker-lottie.json')}
        style={styles.animatedViewStyle}
        autoPlay
        loop={false}
        onAnimationFinish={() => onFinish(true)}
      />
      <PoweredByPickleball />
    </View>
  );
};

export default SplashScreen;
