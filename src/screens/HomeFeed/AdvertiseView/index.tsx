import Text from '@components/Text';
import {
  BorderWidth,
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
import GameMakerGMLogo from '@assets/images/gameMakerGMLogo';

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
  const [logo, setLogo] = useState(null);
  const [extraStyle, setExtraStyle] = useState(null);
  const { triggerPaywall, isSubscribed } = usePaywall();

  const getBackgroundColor = () => {
    const colors = [
      {
        color: Color.purpleLogo,
        textColor: Color.white,
        logo: (
          <GameMakerGMLogo bgColor={Color.purpleLogo} color={Color.white} />
        ),
      },
      {
        color: Color.white,
        textColor: Color.mediumBlack,
        logo: (
          <GameMakerGMLogo bgColor={Color.white} color={Color.purpleBlue} />
        ),
        style: {
          borderWidth: BorderWidth.small1,
          borderColor: Color.purpleLogo,
        },
      },
      {
        color: Color.black,
        textColor: Color.white,
        logo: <GameMakerGMLogo bgColor={Color.black} color={Color.white} />,
      },
      {
        color: Color.softViolet,
        textColor: Color.black,
        logo: (
          <GameMakerGMLogo
            bgColor={Color.softViolet}
            color={Color.purpleLogo}
          />
        ),
      },
      {
        color: Color.textLight,
        textColor: Color.black,
        logo: (
          <GameMakerGMLogo bgColor={Color.textLight} color={Color.purpleLogo} />
        ),
      },
    ];
    const dayIndex = new Date().getDay() % colors.length;
    const selectedColorObj = colors[dayIndex];

    setFontColor(selectedColorObj.textColor);
    setBackgroundColor(selectedColorObj.color);
    setLogo(selectedColorObj.logo);
    setExtraStyle(selectedColorObj?.style ?? null);
  };

  useEffect(() => {
    getBackgroundColor();
  }, []);

  const openPaywall = () => {
    triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.DEFAULT,
      onAlreadySubscribed: () => {},
    });
  };

  if (isSubscribed) return null;

  return (
    <Pressable onPress={openPaywall}>
      <View
        style={[
          styles.container,
          { backgroundColor },
          customStyle,
          extraStyle,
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
