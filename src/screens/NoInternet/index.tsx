import { memo, useState } from 'react';
import { View } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Color, Fonts, FontSizes, Timeout } from '@constants/common';
import { noInternetStyles } from './styles';
import { rf } from '@utils/commonUtils';
import Button from '@components/Button';

const NoInternet = () => {
  const netInfo = useNetInfo();
  const [loading, setLoading] = useState<boolean>(false);

  const _handleRetry = () => {
    setLoading(true);
    setTimeout(() => {
      if (netInfo?.isConnected) {
        setLoading(false);
      } else {
        setLoading(false);
      }
    }, Timeout.timeout2Sec);
  };
  return netInfo?.isConnected === false ? (
    <GestureHandlerRootView style={noInternetStyles.container}>
      <ModalView>
        <View style={noInternetStyles.modalWrapper}>
          <View style={noInternetStyles.modalContainer}>
            <Text
              color={Color.white}
              fontFamily={Fonts.workSansBold}
              fontSize={rf(FontSizes.fontMedium5)}
              content="Alert.yourAreOffline"
              style={noInternetStyles.titleText}
            />
            <Text
              color={Color.lightSilver}
              style={noInternetStyles.detailText}
              fontFamily={Fonts.workSansRegular}
              fontSize={rf(FontSizes.fontMedium1)}
              content="Alert.requiredInternet"
            />
            <Button
              onPress={_handleRetry}
              color={Color.arcticLime}
              title={'Buttons.TRY_AGAIN'}
              style={noInternetStyles.tryAgainButton}
              titleStyle={noInternetStyles.buttonTitle}
              loading={loading}
              fontFamily={Fonts.workSansMedium}
              showLoadingIndicator
            />
          </View>
        </View>
      </ModalView>
    </GestureHandlerRootView>
  ) : null;
};

export default memo(NoInternet);
