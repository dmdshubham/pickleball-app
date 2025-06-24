import Text from '@components/Text';
import {
  Color,
  CountInt,
  PAYWALL_OFFERINGS,
  Percentages,
} from '@constants/common';
import { Pressable, TextStyle, View, ViewStyle } from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import { useEffect, useState } from 'react';
import { usePaywall } from '@hooks/usePaywall';
import { EllipsizeMode } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import GameMakerImage from '@assets/images/gameMakerImage';
import globalStyles from '@styles/globalStyles';

const AdvertiseView = ({
  customStyle = {},
  titleStyle = {},
}: {
  customStyle?: ViewStyle;
  titleStyle?: TextStyle;
}) => {
  const { theme } = useTheme();
  const [fontColor, setFontColor] = useState<string>(theme.colors.textActive);
  const [backgroundColor, setBackgroundColor] = useState<string>(
    Color.chineseBlack,
  );
  const { triggerPaywall } = usePaywall();

  const getBackgroundColor = () => {
    const colors = [
      theme.colors.advertiseColor,
      theme.colors.advertiseColor2,
      Color.americanOrange,
      ColorPalette.primaryL100,
      theme.colors.advertiseColor3,
    ];
    const dayIndex = new Date().getDay() % colors.length;
    if (dayIndex === CountInt.count2 || dayIndex === CountInt.count3) {
      setFontColor(theme.colors.text);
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
      offeringKey: PAYWALL_OFFERINGS.DEFAULT,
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
        <GameMakerImage />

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
