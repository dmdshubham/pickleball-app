import React from 'react';
import {
  StyleSheet,
  View,
  ImageBackground as ImageBG
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Alignment, Dimension, Position, Spacing, windowHeight } from '../../constants/common';
import { BG_IMAGE } from '../../assets/images';
interface ImageBGProps {
  children?: React.ReactNode,
  image?: string,
  shadow?: string
}

const ImageBackground = ({ children, image, shadow = '1' }: ImageBGProps) => {
  return (
    <View style={styles.container}>
      <ImageBG
        source={image ? image : BG_IMAGE}
        style={styles.image}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0)', `rgba(0,0,0,${shadow})`]}
          style={styles.gradient}
        />
        {children}
      </ImageBG>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: windowHeight,
  },
  image: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.center,
  },
  gradient: {
    flex: Dimension.xxxxSmall2,
    position: Position.absolute,
    left: Spacing.xxSmall,
    right: Spacing.xxSmall,
    top: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
  },
});

export default ImageBackground;
