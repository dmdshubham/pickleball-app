import React from 'react';
import {
  View,
  Modal,
  ViewStyle,
  ModalProps,
  TouchableWithoutFeedback,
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
import { Color, Radius } from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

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
