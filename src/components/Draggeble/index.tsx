import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Animated, PanResponder, View } from 'react-native';
import { IDraggableProps } from '../../types/common';
import { CountInt } from '@constants/common';

const Draggable = ({
  index,
  position,
  movingDraggable,
  onMovingDraggable,
  releaseDraggable,
  onReleaseDraggable,
  swap,
  renderChild,
  isDragItem = true,
}: IDraggableProps): JSX.Element => {
  const animatedView = useRef<View>();
  const [zIndex, setZIndex] = useState(CountInt.count0);
  const [isMovedOver, setIsMovedOver] = useState(false);

  useEffect(() => {
    animatedView?.current?.measure((x, y, width, height, pageX, pageY) => {
      if (
        movingDraggable &&
        movingDraggable.index != index &&
        movingDraggable.pageX > pageX &&
        movingDraggable.pageX < pageX + width &&
        movingDraggable.pageY > pageY &&
        movingDraggable.pageY < pageY + height
      ) {
        setIsMovedOver(true);
      } else {
        setIsMovedOver(false);
      }
    });
  }, [movingDraggable]);

  useEffect(() => {
    animatedView?.current?.measure((x, y, width, height, pageX, pageY) => {
      if (
        releaseDraggable &&
        releaseDraggable.index != index &&
        releaseDraggable.pageX > pageX &&
        releaseDraggable.pageX < pageX + width &&
        releaseDraggable.pageY > pageY &&
        releaseDraggable.pageY < pageY + height
      ) {
        if (!isDragItem) {
          swap(index, releaseDraggable.index);
        }
      } else {
        // do nothing
      }
    });
  }, [releaseDraggable]);

  const pan = useRef<any>(new Animated.ValueXY());
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: (evt, gestureState) => !isDragItem,
        onMoveShouldSetPanResponderCapture: (evt, gestureState) => !isDragItem,
        onPanResponderGrant: (evt, gestureState) => {
          setZIndex(1);
          pan.current.setOffset({
            x: pan.current.x._value,
            y: pan.current.y._value,
          });
          pan.current.setValue({ x: CountInt.count0, y: CountInt.count0 });
        },
        onPanResponderMove: Animated.event(
          [null, { dx: pan.current.x, dy: pan.current.y }],
          {
            useNativeDriver: false,
            listener: (evt: any) => {
              const { pageX, pageY } = evt.nativeEvent;
              onMovingDraggable({ index, pageX, pageY });
            },
          },
        ),
        onPanResponderRelease: (evt, gestureState) => {
          setZIndex(0);
          const { pageX, pageY } = evt.nativeEvent;
          onReleaseDraggable({ index, pageX, pageY });
          if (true) {
            Animated.spring(pan.current, {
              toValue: {
                x: CountInt.count0 - pan.current.x._offset,
                y: CountInt.count0 - pan.current.y._offset,
              },
              useNativeDriver: false,
            }).start(() => {
              pan.current.setValue({ x: CountInt.count0, y: CountInt.count0 });
              pan.current.setOffset({ x: CountInt.count0, y: CountInt.count0 });
            });
          } else {
            pan.current.flattenOffset();
          }
        },
      }),
    [isDragItem],
  );

  const panStyle = { transform: pan.current.getTranslateTransform() };
  return (
    <Animated.View
      ref={animatedView}
      {...panResponder.panHandlers}
      style={{ ...panStyle, ...position, ...{ zIndex: zIndex } }}>
      {renderChild(isMovedOver)}
    </Animated.View>
  );
};

export default Draggable;
