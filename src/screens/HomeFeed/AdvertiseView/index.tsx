import { PickleballGo } from '@assets/images';
import PlusLogo from '@assets/images/plusLogo';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, CountInt, Percentages } from '@constants/common';
import { TextStyle, View, ViewStyle } from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import { useEffect, useState } from 'react';
import RevenueCatUI, { PAYWALL_RESULT } from 'react-native-purchases-ui';

const AdvertiseView = ({
  customStyle = {},
  titleStyle = {},
}: {
  customStyle?: ViewStyle;
  titleStyle?: TextStyle;
}) => {
  const [fontColor, setFontColor] = useState<string>(Color.white);
  const [backgroundColor, setBackgroundColor] = useState<string>(
    Color.chineseBlack,
  );

  const getBackgroundColor = () => {
    const colors = [
      Color.chineseBlack,
      Color.iris,
      Color.americanOrange,
      ColorPalette.primaryL100,
      Color.white,
    ];
    const dayIndex = new Date().getDay() % colors.length;
    if (dayIndex === CountInt.count2 || dayIndex === CountInt.count3) {
      setFontColor(Color.chineseBlack);
    } else if (dayIndex === CountInt.count4) {
      setFontColor(Color.iris);
    }
    setBackgroundColor(colors[dayIndex]);
  };

  useEffect(() => {
    getBackgroundColor();
  }, []);

  async function presentPaywall(): Promise<boolean> {
    // Present paywall for current offering:
    const paywallResult: PAYWALL_RESULT = await RevenueCatUI.presentPaywall();
    // or if you need to present a specific offering:
    // const paywallResult: PAYWALL_RESULT = await RevenueCatUI.presentPaywall({
    //   offering: offering, // Optional Offering object obtained through getOfferings
    // });

    console.log('paywallResult', paywallResult);

    switch (paywallResult) {
      case PAYWALL_RESULT.NOT_PRESENTED:
      case PAYWALL_RESULT.ERROR:
      case PAYWALL_RESULT.CANCELLED:
        return false;
      case PAYWALL_RESULT.PURCHASED:
      case PAYWALL_RESULT.RESTORED:
        return true;
      default:
        return false;
    }
  }

  // async function presentPaywallIfNeeded() {
  //   // Present paywall for current offering:
  //   const paywallResult: PAYWALL_RESULT =
  //     await RevenueCatUI.presentPaywallIfNeeded({
  //       requiredEntitlementIdentifier: 'pro',
  //     });
  //   // If you need to present a specific offering:
  //   const paywallResult: PAYWALL_RESULT =
  //     await RevenueCatUI.presentPaywallIfNeeded({
  //       offering: offering, // Optional Offering object obtained through getOfferings
  //       requiredEntitlementIdentifier: 'pro',
  //     });
  // }

  return (
    // <TouchableOpacity onPress={presentPaywall}> TODO: will do it in the upcoming PR
    <Card
      cardStyle={[
        styles.container,
        { backgroundColor: backgroundColor },
        customStyle,
      ]}>
      <PickleballGo width={Percentages.percent35} />
      <View style={styles.plusLogo}>
        <PlusLogo width={Percentages.percent27} />
      </View>
      <Text
        content="Labels.homeFeed.UnlockExclusiveFeatures"
        style={[styles.text, { color: fontColor }, titleStyle]}
      />
    </Card>
    // </TouchableOpacity>
  );
};
export default AdvertiseView;
