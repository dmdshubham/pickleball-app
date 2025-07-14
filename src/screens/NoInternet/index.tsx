import { memo, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ButtonRole, Color, Fonts, FontSizes } from '@constants/common';
import { createStyles } from './styles';
import { rf } from '@utils/commonUtils';
import Button from '@components/Button';
import { RequestMethodsEnum } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';

const NoInternet = () => {
  const netInfo = useNetInfo();
  const [hasInternet, setHasInternet] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const { theme } = useTheme();
  const noInternetStyles = createStyles(theme);
  useEffect(() => {
    _handleCheckInternet();
  }, []);

  const _handleCheckInternet = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://www.google.com', {
        method: RequestMethodsEnum.HEAD,
      });
      if (response.ok) {
        setLoading(false);
        setHasInternet(true);
      } else {
        setLoading(false);
        setHasInternet(false);
      }
    } catch {
      setLoading(false);
      setHasInternet(false);
    }
  };

  const _handleRetry = async () => {
    _handleCheckInternet();
  };

  return !hasInternet || !netInfo.isConnected ? (
    <GestureHandlerRootView style={noInternetStyles.container}>
      <ModalView>
        <View style={noInternetStyles.modalWrapper}>
          <View style={noInternetStyles.modalContainer}>
            <Text
              color={theme.colors.textActive}
              fontFamily={Fonts.workSansBold}
              fontSize={rf(FontSizes.fontMedium5)}
              content="Alert.yourAreOffline"
              style={noInternetStyles.titleText}
            />
            <Text
              color={theme?.dark ? Color.lightSilver : Color.lightBlack}
              style={noInternetStyles.detailText}
              fontFamily={Fonts.workSansRegular}
              fontSize={rf(FontSizes.fontMedium1)}
              content="Alert.requiredInternet"
            />
            <Button
              onPress={_handleRetry}
              color={theme.colors.primary}
              title={'Buttons.TRY_AGAIN'}
              style={noInternetStyles.tryAgainButton}
              titleStyle={noInternetStyles.buttonTitle}
              loading={loading}
              fontFamily={Fonts.workSansMedium}
              showLoadingIndicator
              role={ButtonRole.primary}
            />
          </View>
        </View>
      </ModalView>
    </GestureHandlerRootView>
  ) : null;
};

export default memo(NoInternet);
