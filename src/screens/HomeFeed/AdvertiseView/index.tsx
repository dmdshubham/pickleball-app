import Text from '@components/Text';
import {
  Color,
  CountInt,
  PAYWALL_OFFERINGS,
  Percentages,
} from '@constants/common';
import { Pressable, TextStyle, View, ViewStyle } from 'react-native';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { usePaywall } from '@hooks/usePaywall';
import { EllipsizeMode } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import GameMakerLogoWhite from '@assets/images/gameMakerLogoWhite';
import GameMakerLogoBlack from '@assets/images/gameMakerLogoBlack';
import GameMakerLogoLight from '@assets/images/gameMakerLogoLight';
import GameMakerLogoOffWhite from '@assets/images/gameMakerLogoOffWhite';
import GameMakerLogoPurple from '@assets/images/gameMakerLogoPurple';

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
  const [logo, setLogo] = useState(<GameMakerLogoWhite />);
  const { triggerPaywall } = usePaywall();

  const getBackgroundColor = () => {
    const colors = [
      {
        color: Color.purpleLogo,
        textColor: Color.white,
        logo: <GameMakerLogoPurple />,
      },
      {
        color: Color.white,
        textColor: Color.mediumBlack,
        logo: <GameMakerLogoWhite />,
      },
      {
        color: Color.black,
        textColor: Color.white,
        logo: <GameMakerLogoBlack />,
      },
      {
        color: Color.softViolet,
        textColor: Color.black,
        logo: <GameMakerLogoLight />,
      },
      {
        color: Color.textLight,
        textColor: Color.black,
        logo: <GameMakerLogoOffWhite />,
      },
    ];
    const dayIndex = new Date().getDay() % colors.length;
    const selectedColorObj = colors[dayIndex];

    setFontColor(selectedColorObj.textColor); // Set from textColor key
    setBackgroundColor(selectedColorObj.color); // Set from color key
    setLogo(selectedColorObj.logo);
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
        {logo}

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
