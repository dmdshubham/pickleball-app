import React from 'react';
import { Modal, TouchableWithoutFeedback, Keyboard, View } from 'react-native';
import {
  PanGestureHandler,
  GestureHandlerRootView,
  State,
} from 'react-native-gesture-handler';
import { ANIMATION_TYPE } from '@constants/enum';
import globalStyles from '@styles/globalStyles';
import { BlurView } from '@react-native-community/blur';
import { BlurTypeEnum } from '@enums/ENUM';
import { Color, Radius } from '@constants/common';
import { ModalViewProps } from '../../types/common';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
  initialWindowMetrics,
} from 'react-native-safe-area-context';

const ModalContent = ({
  children,
  containerStyle,
  style,
  showBlurBackground,
  blurValue,
  handleGestureEvent,
  handleGestureStateChange,
}: any) => {
  const insets = useSafeAreaInsets();

  return (
    <GestureHandlerRootView style={globalStyles.flex1}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <PanGestureHandler
          onGestureEvent={handleGestureEvent}
          onHandlerStateChange={handleGestureStateChange}>
          <View
            style={[
              globalStyles.flexGrow1,
              {
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                paddingLeft: insets.left,
                paddingRight: insets.right,
              },
              containerStyle,
            ]}>
            {showBlurBackground && (
              <BlurView
                style={[
                  globalStyles.blurViewStyle,
                  {
                    backgroundColor: Color.blurBackground,
                  },
                ]}
                blurType={BlurTypeEnum.LIGHT}
                blurAmount={blurValue}
                reducedTransparencyFallbackColor={Color.white}
              />
            )}
            <View style={[globalStyles.flexGrow1, style]}>{children}</View>
          </View>
        </PanGestureHandler>
      </TouchableWithoutFeedback>
    </GestureHandlerRootView>
  );
};

const ModalView = ({
  children,
  fromSignup = false,
  transparent = true,
  visible = true,
  onRequestClose,
  animationType,
  showBlurBackground = false,
  style,
  containerStyle,
  blurValue = Radius.radius15,
}: ModalViewProps) => {
  let translationY = 0;

  const handleGestureEvent = event => {
    translationY = event.nativeEvent.translationY;
  };

  const handleGestureStateChange = event => {
    if (event.nativeEvent.state === State.END && translationY > 100) {
      onRequestClose && onRequestClose();
    }
  };

  return (
    <Modal
      animationType={
        fromSignup ? ANIMATION_TYPE.NONE : animationType || ANIMATION_TYPE.SLIDE
      }
      transparent={transparent}
      visible={visible}
      onRequestClose={onRequestClose}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <ModalContent
          containerStyle={containerStyle}
          style={style}
          showBlurBackground={showBlurBackground}
          blurValue={blurValue}
          onRequestClose={onRequestClose}
          handleGestureEvent={handleGestureEvent}
          handleGestureStateChange={handleGestureStateChange}>
          {children}
        </ModalContent>
      </SafeAreaProvider>
    </Modal>
  );
};

export default ModalView;
