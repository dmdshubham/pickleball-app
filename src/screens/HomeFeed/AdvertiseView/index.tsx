import { PickleballGo } from '@assets/images';
import PlusLogo from '@assets/images/plusLogo';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, CountInt, Percentages } from '@constants/common';
import { View } from 'react-native';
import { styles } from './styles';
import ColorPalette from '@styles/theme/Palette';
import { useEffect, useState } from 'react';

const AdvertiseView = () => {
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

  return (
    <Card cardStyle={[styles.container, { backgroundColor: backgroundColor }]}>
      <PickleballGo width={Percentages.percent35} />
      <View style={styles.plusLogo}>
        <PlusLogo width={Percentages.percent27} />
      </View>
      <Text
        content="Labels.homeFeed.UnlockExclusiveFeatures"
        style={[styles.text, { color: fontColor }]}
      />
    </Card>
  );
};
export default AdvertiseView;
