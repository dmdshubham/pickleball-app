import React from 'react';
import { View, ImageBackground as ImageBG } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { SPLASH_IMAGE } from '../../assets/images';
import { styles } from './styles';
import { Opacity } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
interface ImageBGProps {
  children?: React.ReactNode;
  image?: string;
  shadow?: number;
  startShadow?: number;
  isWelcome?: boolean;
}

const ImageBackground = ({
  children,
  image,
  shadow = Opacity.opacity10,
  startShadow = Opacity.opacity8,
  isWelcome = false,
}: ImageBGProps) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <ImageBG source={image ? image : SPLASH_IMAGE} style={styles.image}>
        {theme.dark || !isWelcome ? (
          <LinearGradient
            colors={
              theme.dark
                ? [`rgba(0,0,0,${startShadow})`, `rgba(0,0,0,${shadow})`]
                : [
                    `rgba(255,255,255,${startShadow})`,
                    `rgba(255,255,255,${shadow})`,
                  ]
            }
            style={styles.gradient}
          />
        ) : null}
        {children}
      </ImageBG>
    </View>
  );
};

export default ImageBackground;
