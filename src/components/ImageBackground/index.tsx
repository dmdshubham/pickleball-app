import React from 'react';
import { View, ImageBackground as ImageBG } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { SPLASH_IMAGE } from '../../assets/images';
import { styles } from './styles';
import { Opacity } from '@constants/common';
interface ImageBGProps {
  children?: React.ReactNode;
  image?: string;
  shadow?: number;
  startShadow?: number;
}

const ImageBackground = ({
  children,
  image,
  shadow = Opacity.opacity10,
  startShadow = Opacity.opacity8,
}: ImageBGProps) => {
  return (
    <View style={styles.container}>
      <ImageBG source={image ? image : SPLASH_IMAGE} style={styles.image}>
        <LinearGradient
          colors={[`rgba(0,0,0,${startShadow})`, `rgba(0,0,0,${shadow})`]}
          style={styles.gradient}
        />
        {children}
      </ImageBG>
    </View>
  );
};

export default ImageBackground;
