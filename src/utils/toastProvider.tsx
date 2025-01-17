import React, {
  createContext,
  useState,
  useCallback,
  useContext,
  useEffect,
  useRef,
  ReactNode,
} from 'react';
import { Animated, Easing, View } from 'react-native';

import Text from '@components/Text';
import {
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import { toastStyles } from '@styles/globalStyles';
import {
  ToastContextType,
  ToastMessage,
  ToastProviderProps,
  ToastType,
} from '../types/common';
import { rf, rh } from './commonUtils';
import {
  ToastErrorIcon,
  ToastInfoIcon,
  ToastSuccessIcon,
  ToastWarningIcon,
} from '@assets/images';

const ToastContext = createContext<ToastContextType | undefined>(undefined);
let toastRef:
  | ((message: string, type?: ToastType, duration?: number) => void)
  | null = null;

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toastQueue, setToastQueue] = useState<ToastMessage[]>([]);
  const [toastVisible, setToastVisible] = useState(false);
  const [currentToast, setCurrentToast] = useState<ToastMessage | null>(null);
  const slideAnim = useRef(new Animated.Value(-Dimension.dimension110)).current;

  const showToast = useCallback(
    (
      message: string,
      type: ToastType = ToastEnumType.info,
      duration: number = Timeout.timeout2Sec,
    ) => {
      setToastQueue(prev => [...prev, { message, type, duration }]);
    },
    [],
  );

  useEffect(() => {
    toastRef = showToast;
    return () => {
      toastRef = null;
    };
  }, [showToast]);

  const processQueue = useCallback(() => {
    if (toastQueue.length > Length.length0 && !toastVisible) {
      const nextToast = toastQueue[CountInt.count0];
      setCurrentToast(nextToast);
      setToastQueue(prev => prev.slice(CountInt.count1));
      setToastVisible(true);

      Animated.timing(slideAnim, {
        toValue: rh(Spacing.small1),
        duration: Timeout.timeout150,
        useNativeDriver: true,
        easing: Easing.ease,
      }).start();

      setTimeout(() => {
        hideToast();
      }, nextToast.duration);
    }
  }, [toastQueue, toastVisible, slideAnim]);

  const hideToast = useCallback(() => {
    Animated.timing(slideAnim, {
      toValue: -rh(Dimension.medium4),
      duration: Timeout.timeout150,
      useNativeDriver: true,
      easing: Easing.ease,
    }).start(() => {
      setToastVisible(false);
      setCurrentToast(null);
    });
  }, []);

  useEffect(() => {
    processQueue();
  }, [toastQueue, toastVisible, slideAnim]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {currentToast && (
        <Animated.View
          style={[
            toastStyles.toastContainer,
            {
              transform: [{ translateY: slideAnim }],
            },
          ]}>
          <View style={toastStyles.toastTitleWrapper}>
            {getToastIcon(currentToast.type || ToastEnumType.info)}
            <View style={toastStyles.toastTypeText}>
              <Text
                content={getToastTitle(currentToast.type || ToastEnumType.info)}
                fontSize={rf(FontSizes.fontMedium1)}
                color={Color.white}
                style={toastStyles.toastTitle}
              />
              <Text
                content={currentToast.message}
                fontFamily={Fonts.sfProRegular}
                fontSize={rf(FontSizes.fontSmall4)}
                color={Color.lightWhite}
                style={toastStyles.toastMessage}
              />
            </View>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType | null => {
  const context = useContext(ToastContext);
  if (!context) {
    return null;
  }
  return context;
};

export const ShowGlobalToast = (
  message: string,
  type: ToastType = ToastEnumType.info,
  duration: number = Timeout.timeout3Sec,
): void => {
  if (toastRef) {
    toastRef(message, type, duration);
  }
};

const getToastIcon = (type: ToastType): ReactNode => {
  switch (type) {
    case ToastEnumType.success:
      return <ToastSuccessIcon stroke={Color.green} />;
    case ToastEnumType.error:
      return (
        <ToastErrorIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
      );
    case ToastEnumType.info:
      return <ToastInfoIcon strokeWidth={Width.width2} />;
    case ToastEnumType.warning:
      return <ToastWarningIcon strokeWidth={Width.width2} />;
    default:
      return <ToastInfoIcon strokeWidth={Width.width2} />;
  }
};
const getToastTitle = (type: ToastType): string => {
  switch (type) {
    case ToastEnumType.success:
      return 'Labels.toast.success';
    case ToastEnumType.error:
      return 'Labels.toast.error';
    case ToastEnumType.info:
      return 'Labels.toast.info';
    case ToastEnumType.warning:
      return 'Labels.toast.warning';
    default:
      return 'Labels.toast.info';
  }
};
