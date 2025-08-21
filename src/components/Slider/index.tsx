import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, PanResponder, Pressable, LayoutChangeEvent } from 'react-native';
import debounce from 'lodash.debounce';
import {
  Dimension,
  Height,
  Width,
  windowWidth,
  Timeout,
  PAYWALL_OFFERINGS,
  CountInt,
} from '@constants/common';
import { createStyles } from './styles';
import { SliderValues } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { usePaywall } from '@hooks/usePaywall';
import { isGuestUser } from '@utils/authRoles';
import SignUpModal from '@components/SignUpModal';

interface SliderProps {
  min?: number;
  max?: number;
  initialValue?: number;
  onValueChange?: (value: number) => void;
  sliderValue?: number;
  step?: number;
}

const Slider = ({
  min = SliderValues.MIN,
  max = SliderValues.MAX,
  initialValue = SliderValues.DEFAULT,
  onValueChange,
  sliderValue,
  step = 1,
}: SliderProps) => {
  const [value, setValue] = useState(sliderValue ? sliderValue : initialValue);
  const [trackWidth, setTrackWidth] = useState(windowWidth - Width.width50);
  const thumbSize = Dimension.xxSmall4;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { triggerPaywall, isSubscribed } = usePaywall();
  const isGuestLogin = isGuestUser();
  const [showGuestModal, setShowGuestModal] = useState(false);

  // ref to store the last value before the paywall is shown,
  const lastValidValue = useRef(initialValue);
  const isHandlingPaywall = useRef(false);

  const roundToStep = (val: number) => {
    return Math.round(val / step) * step;
  };

  const debouncedUpdate = useCallback(
    debounce((newValue: number) => {
      onValueChange?.(newValue);
    }, Timeout.timeout100),
    [onValueChange],
  );

  useEffect(() => {
    if (typeof sliderValue === 'number' && !isHandlingPaywall.current) {
      setValue(sliderValue);
    }
  }, [sliderValue]);

  const updateValueFromGesture = async (dx: number) => {
    // if already handling a paywall, don't update the value
    if (isHandlingPaywall.current) {
      return;
    }

    const newRawValue = value + (dx / trackWidth) * (max - min);
    const clamped = Math.max(min, Math.min(newRawValue, max));
    const steppedValue = roundToStep(clamped);

    if (steppedValue > SliderValues.PAYWALL_VALUE && isGuestLogin) {
      setShowGuestModal(true);
    } else if (steppedValue > SliderValues.PAYWALL_VALUE && !isSubscribed) {
      isHandlingPaywall.current = true;
      const didSubscribe = await triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.SEARCH_DISTANCE,
        onAlreadySubscribed: () => {
          // no state updates.
        },
        onClose: () => {
          // if the user closes the paywall, reset the slider
          setValue(SliderValues.PAYWALL_VALUE);
          debouncedUpdate(SliderValues.PAYWALL_VALUE);
          isHandlingPaywall.current = false;
        },
      });
      if (didSubscribe) {
        // ff user subscribed, update the slider to the new value
        setValue(steppedValue);
        debouncedUpdate(steppedValue);
        isHandlingPaywall.current = false;
      }
    } else {
      setValue(steppedValue);
      debouncedUpdate(steppedValue);
    }
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) => {
      updateValueFromGesture(gestureState.dx);
    },
  });

  const handleTrackPress = (event: any) => {
    if (isHandlingPaywall.current) {
      return;
    }
    const tapX = event.nativeEvent.locationX;
    const rawValue = min + (tapX / trackWidth) * (max - min);
    const steppedValue = roundToStep(Math.max(min, Math.min(rawValue, max)));

    if (steppedValue > SliderValues.PAYWALL_VALUE && isGuestLogin) {
      setShowGuestModal(true);
    } else if (steppedValue > SliderValues.PAYWALL_VALUE && !isSubscribed) {
      isHandlingPaywall.current = true;
      triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.SEARCH_DISTANCE,
        onAlreadySubscribed: () => {
          // usePaywall hook handles updating the subscription
        },
        onClose: () => {
          setValue(SliderValues.PAYWALL_VALUE);
          debouncedUpdate(SliderValues.PAYWALL_VALUE);
          isHandlingPaywall.current = false;
        },
      });
    } else {
      setValue(steppedValue);
      debouncedUpdate(steppedValue);
    }
  };

  const leftPos = () => {
    const left = ((value - min) / (max - min)) * trackWidth - thumbSize / 2;
    return Math.max(0, Math.min(left, trackWidth - thumbSize));
  };

  const filledTrack = () => {
    return ((value - min) / (max - min)) * trackWidth;
  };

  const onTrackLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  const renderStepMarkers = () => {
    if (step <= 10) {
      return null;
    }

    const markers = [];
    const numSteps = Math.floor((max - min) / step) + CountInt.count1;

    for (let i = 0; i < numSteps; i++) {
      const stepValue = min + i * step;

      if (stepValue <= max && stepValue !== min && stepValue !== max) {
        const position = ((stepValue - min) / (max - min)) * trackWidth;
        markers.push(
          <View
            key={`step-${i}`}
            style={[
              styles.stepMarker,
              {
                left: position,
              },
            ]}
          />,
        );
      }
    }

    return markers;
  };

  return (
    <View style={styles.container}>
      <Pressable
        onLayout={onTrackLayout}
        onPress={handleTrackPress}
        style={[styles.inActiveTrack, { width: trackWidth }]}>
        <View style={[styles.activeTrack, { width: filledTrack() }]} />
        {step > CountInt.count10 && renderStepMarkers()}
        <View
          style={[
            styles.thumb,
            {
              left: leftPos(),
              width: thumbSize,
              height: thumbSize,
            },
          ]}
          {...panResponder.panHandlers}
        />
      </Pressable>
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
    </View>
  );
};

export default Slider;
