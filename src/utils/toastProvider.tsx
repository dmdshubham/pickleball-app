import React, {
  createContext,
  useState,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from 'react';
import {
  Animated,
  Easing,
  Linking,
  Modal,
  TextStyle,
  View,
  Text as TextWrapper,
} from 'react-native';

// Removed duplicate import of Text
import {
  ButtonRole,
  Color,
  CountInt,
  Dimension,
  Durations,
  Fonts,
  FontSizes,
  Length,
  Radius,
  RecordNotFound,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import { toastThemeStyles } from '@styles/globalStyles';
import {
  ToastContextType,
  ToastMessage,
  ToastProviderProps,
  ToastType,
} from '../types/common';
import { rf, rh } from './commonUtils';
import {
  ErrorImageIcon,
  ToastErrorIcon,
  ToastInfoIcon,
  ToastSuccessIcon,
  ToastWarningIcon,
} from '@assets/images';
import Button from '@components/Button';
import { BlurView } from '@react-native-community/blur';
import { BlurTypeEnum } from '@enums/ENUM';
import { SuccessImageIcon } from '@assets/images/SuccessImageIcon';
import Text from '@components/Text';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { goBack, navigationRef } from './navUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isiOS } from '@constants/platform';
import UpdateAppImage from '@assets/images/updateAppImage';

const ToastContext = createContext<ToastContextType | undefined>(undefined);
type ToastRenderType = 'toast' | 'modal';

let toastRef:
  | ((
      message: string,
      type?: ToastType,
      duration?: number,
      renderAs?: ToastRenderType,
      isGoBack?: boolean,
      onClose?: () => void,
    ) => void)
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
      renderAs: ToastRenderType = 'toast',
      isGoBack: boolean = false,
      onClose?: () => void,
    ) => {
      setToastQueue(prev => [
        ...prev,
        {
          message,
          type,
          duration,
          renderAs,
          isGoBack,
          onHide: () => {
            if (onClose) {
              onClose();
            }
          },
        },
      ]);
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
      if (nextToast?.renderAs === 'toast') {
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
      {currentToast &&
        (currentToast.renderAs === 'modal' ? (
          <ToastModal message={currentToast} onHide={hideToast} />
        ) : (
          <Toast message={currentToast} onHide={hideToast} />
        ))}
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
  renderAs: ToastRenderType = 'toast',
  isGoBack?: boolean,
  onClose?: () => void,
): void => {
  if (toastRef) {
    toastRef(message, type, duration, renderAs, isGoBack, onClose);
  }
};

export interface CustomiseStringProps {
  title?: string;
  url?: string;
}

export async function handleURLPress(url: string) {
  const supported = await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    ShowGlobalToast(
      `${API_ERROR_RESPONSE.ERROR_OPEN_URL} ${url}`,
      ToastEnumType.error,
      Timeout.timeout3Sec,
    );
  }
}

export function getCustomizeTxt(
  str: Array<string | CustomiseStringProps>,
  style: TextStyle = {},
  customStyle: TextStyle = {},
) {
  return (
    <TextWrapper style={style} allowFontScaling={false}>
      {str.map((item, index) =>
        typeof item === 'object' ? (
          <Text
            content={item?.title ?? ''}
            key={index}
            style={customStyle}
            onPress={() => handleURLPress(item?.url ?? '')}
          />
        ) : (
          <Text content={item} key={index} />
        ),
      )}
    </TextWrapper>
  );
}

export const Toast: React.FC<{
  message: ToastMessage | null;
  onHide: () => void;
}> = ({ message, onHide }) => {
  const slideAnim = useRef(new Animated.Value(-Dimension.dimension110)).current;
  const [visible, setVisible] = useState(false);
  const { theme } = useTheme();
  const toastStyles = toastThemeStyles(theme);

  useEffect(() => {
    if (message) {
      setVisible(true);
      if (message.renderAs !== 'modal') {
        Animated.timing(slideAnim, {
          toValue: rh(Spacing.small1),
          duration: Timeout.timeout150,
          useNativeDriver: true,
          easing: Easing.ease,
        }).start();
        setTimeout(() => {
          hideToast();
        }, message.duration || Timeout.timeout2Sec);
      }
    }
  }, [message]);

  const hideToast = () => {
    Animated.timing(slideAnim, {
      toValue: -rh(Dimension.medium4),
      duration: Timeout.timeout150,
      useNativeDriver: true,
      easing: Easing.ease,
    }).start(() => {
      setVisible(false);
      if (message?.onHide) {
        message.onHide();
      }
      onHide();
    });
  };

  if (!visible || !message) {
    return null;
  }

  const getToastStyle = (type: ToastType) => {
    switch (type) {
      case ToastEnumType.success || ToastEnumType.warning || ToastEnumType.info:
        return toastStyles.toastContainerSuccess;
      case ToastEnumType.error:
        return toastStyles.toastContainerError;
      default:
        return toastStyles.toastContainerSuccess;
    }
  };

  const getToastTitleStyle = (type: ToastType) => {
    switch (type) {
      case ToastEnumType.success || ToastEnumType.warning || ToastEnumType.info:
        return toastStyles.toastTitleSuccess;
      case ToastEnumType.error:
        return toastStyles.toastTitleError;
      default:
        return toastStyles.toastTitleSuccess;
    }
  };

  const getToastMessageStyle = (type: ToastType) => {
    switch (type) {
      case ToastEnumType.success || ToastEnumType.warning || ToastEnumType.info:
        return toastStyles.toastMessageSuccess;
      case ToastEnumType.error:
        return toastStyles.toastMessageError;
      default:
        return toastStyles.toastMessageSuccess;
    }
  };

  return (
    <Animated.View
      style={[
        getToastStyle(message.type || ToastEnumType.info),
        {
          transform: [{ translateY: slideAnim }],
        },
      ]}>
      <View style={toastStyles.toastTitleWrapper}>
        {getToastIcon(message.type || ToastEnumType.info)}
        <View style={toastStyles.toastTypeText}>
          <Text
            content={getToastTitle(message.type || ToastEnumType.info)}
            fontSize={rf(FontSizes.fontMedium1)}
            style={getToastTitleStyle(message.type || ToastEnumType.info)}
          />
          <Text
            content={message.message}
            fontSize={rf(FontSizes.fontSmall4)}
            color={
              message.type === ToastEnumType.error ? Color.white : Color.black
            }
            style={getToastMessageStyle(message.type || ToastEnumType.info)}
          />
        </View>
      </View>
    </Animated.View>
  );
};

export const ToastModal: React.FC<{
  message: ToastMessage;
  onHide: () => void;
}> = ({ message, onHide }) => {
  const fadeAnim = useRef(new Animated.Value(CountInt.count0)).current;
  const { theme } = useTheme();
  const toastStyles = toastThemeStyles(theme);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: CountInt.count1,
      duration: Durations.Low,
      useNativeDriver: true,
    }).start();
  }, []);

  const checkIfPageAccessible = () => {
    if (message.message === RecordNotFound || message.isGoBack) {
      // For Ghost user profile
      if (message.onHide) {
        message.onHide();
      }
      onHide();
      navigationRef.canGoBack() && goBack();
    } else {
      if (message.onHide) {
        message.onHide();
      }
      onHide();
    }
  };
  return (
    <Modal animationType="none" transparent visible>
      <Animated.View style={[toastStyles.modalBackdrop, { opacity: fadeAnim }]}>
        <BlurView
          style={toastStyles.blurViewStyle}
          blurType={BlurTypeEnum.LIGHT}
          blurAmount={Radius.radius15}
          reducedTransparencyFallbackColor={Color.white}
        />
        <View style={toastStyles.modalContainer}>
          <View style={toastStyles.errorImageWrapper}>
            {message?.type === ToastEnumType.success ? (
              <SuccessImageIcon />
            ) : message?.type === ToastEnumType.appUpdate ? (
              <UpdateAppImage />
            ) : (
              <ErrorImageIcon />
            )}
          </View>
          <Text
            content={getToastTitle(message.type || ToastEnumType.info)}
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
            style={toastStyles.modalTitle}
            lineHeight={Spacing.large3}
          />
          <Text
            content={message.message}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.interRegular}
            style={toastStyles.modalMessage}
            lineHeight={Spacing.large3}
          />
          <Button
            color={Color.white}
            role={ButtonRole.primary}
            onPress={checkIfPageAccessible}
            title={
              message.type === ToastEnumType.appUpdate
                ? 'Buttons.GET_UPDATE_NOW'
                : 'Buttons.CLOSE'
            }
          />
          {message.type === ToastEnumType.appUpdate ? (
            <Button
              color={theme.colors.text}
              role={ButtonRole.transparentContainerYellow}
              onPress={() => message.onHide()}
              title="Buttons.NOT_NOW"
              style={{ marginTop: Spacing.medium2 }}
            />
          ) : null}
        </View>
      </Animated.View>
    </Modal>
  );
};

const getToastIcon = (type: ToastType) => {
  switch (type) {
    case ToastEnumType.success:
      return <ToastSuccessIcon stroke={Color.green} />;
    case ToastEnumType.error:
      return (
        <ToastErrorIcon
          height={Dimension.xSmall1}
          color={Color.white}
          width={Dimension.xSmall1}
        />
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
      return 'Labels.toast.exclamationSuccess';
    case ToastEnumType.error:
      return 'Labels.toast.exclamationError';
    case ToastEnumType.info:
      return 'Labels.toast.info';
    case ToastEnumType.warning:
      return 'Labels.toast.warning';
    case ToastEnumType.notice:
      return 'Labels.toast.notice';
    case ToastEnumType.empty:
      return '';
    case ToastEnumType.appUpdate:
      return 'Labels.common.updateAvailable';
    default:
      return 'Labels.toast.info';
  }
};
