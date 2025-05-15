import { PickleballGo } from '@assets/images';
import PlusLogo from '@assets/images/plusLogo';
import Card from '@components/Card';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  PAYWALL_OFFERINGS,
  Percentages,
  ToastEnumType,
} from '@constants/common';
import {
  Pressable,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import { useEffect, useState } from 'react';
import { usePaywall } from '@hooks/usePaywall';
import { EllipsizeMode } from '@enums/ENUM';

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
  const { triggerPaywall } = usePaywall();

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

  const openPaywall = () => {
    triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.BANNER_ADS,
      onAlreadySubscribed: () => {
        //TODOITEM
      },
    });
  };

  return (
    <Pressable onPress={openPaywall}>
      <View
        style={[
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
          style={[
            styles.text,
            { color: fontColor, width: Percentages.percent55 },
            titleStyle,
          ]}
          ellipsizeMode={EllipsizeMode.TAIL}
          numberOfLines={CountInt.count1}
        />
      </View>
    </Pressable>
  );
};

export default AdvertiseView;
