import React from 'react';
import {
  View,
  Modal,
  ViewStyle,
  ModalProps,
  TouchableWithoutFeedback,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  GestureEvent,
  GestureHandlerRootView,
  HandlerStateChangeEvent,
  PanGestureHandler,
  PanGestureHandlerEventPayload,
  State,
} from 'react-native-gesture-handler';
import { BlurView } from '@react-native-community/blur';

import { BlurTypeEnum } from '@enums/ENUM';
import { Color, Height, Radius, Width } from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { CrossIcon } from '@assets/images';

interface CustomBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: any;
  containerStyle?: ViewStyle;
  showBlurBackground?: boolean;
  animationType?: ModalProps['animationType'];
  closeActionSheet?: boolean;
  showWhiteBg?: boolean;
  blurBackgroundColor?: string;
  hasBackdrop?: boolean; // when false, taps outside pass through to screen
  showCloseIcon?: boolean; // when true, show floating close button on sheet
}

const CustomBottomSheet = ({
  visible,
  onClose,
  children,
  containerStyle,
  showBlurBackground = false,
  animationType = ANIMATION_TYPE.FADE,
  closeActionSheet = false,
  showWhiteBg = false,
  blurBackgroundColor = Color.rgbaBlack,
  hasBackdrop = true,
  showCloseIcon = false,
}: CustomBottomSheetProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  let translationY = 0;
  const handleGestureEvent = (
    event: GestureEvent<PanGestureHandlerEventPayload>,
  ) => {
    translationY = event.nativeEvent.translationY;
  };

  const handleGestureStateChange = (
    event: HandlerStateChangeEvent<PanGestureHandlerEventPayload>,
  ) => {
    if (
      event.nativeEvent.state === State.END &&
      translationY > 100 // Adjust threshold as needed
    ) {
      onClose && onClose();
    }
  };
  if (!hasBackdrop) {
    if (!visible) {
      return null;
    }
    return (
      <View style={styles.container}>
        <GestureHandlerRootView pointerEvents="box-none">
          <View
            pointerEvents="box-none"
            style={[StyleSheet.absoluteFillObject, styles.gestureHandlerStyle]}>
            <PanGestureHandler
              onGestureEvent={handleGestureEvent}
              onHandlerStateChange={handleGestureStateChange}>
              <View style={[styles.bottomSheet, containerStyle]}>
                {showCloseIcon ? (
                  <TouchableOpacity onPress={onClose} style={styles.closeIcon}>
                    <CrossIcon
                      height={Height.height24}
                      width={Width.width24}
                      color={Color.black}
                    />
                  </TouchableOpacity>
                ) : null}
                {children}
              </View>
            </PanGestureHandler>
          </View>
        </GestureHandlerRootView>
      </View>
    );
  }

  return (
    <Modal
      transparent
      visible={visible}
      animationType={animationType}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={[styles.overlay, showWhiteBg && styles.whiteBg]}>
          {showBlurBackground ? (
            <BlurView
              style={[
                styles.blurViewStyle,
                {
                  backgroundColor: blurBackgroundColor,
                },
              ]}
              blurType={BlurTypeEnum.LIGHT}
              blurAmount={Radius.radius15}
              overlayColor={Color.blurBackground}
              reducedTransparencyFallbackColor={Color.white}
            />
          ) : null}
          <TouchableWithoutFeedback
            onPress={() => {
              if (closeActionSheet) {
                onClose();
              }
            }}>
            <GestureHandlerRootView style={styles.gestureHandlerStyle}>
              <PanGestureHandler
                onGestureEvent={handleGestureEvent}
                onHandlerStateChange={handleGestureStateChange}>
                <View style={[styles.bottomSheet, containerStyle]}>
                  {children}
                </View>
              </PanGestureHandler>
            </GestureHandlerRootView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CustomBottomSheet;
