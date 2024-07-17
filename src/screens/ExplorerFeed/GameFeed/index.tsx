import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '../../../components/TabHeader';
import { Labels } from '../../../constants/labels';
import { styles } from './styles'
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, FontWeight, Fonts, IconSize, Position, Spacing } from '../../../constants/common';
const GameFeed = () => {
  const [tabName, setTab] = useState(Labels.exploreScreen.Games)
  const tabItemPress = (itemName: any) => {
    setTab(itemName)
  }
  return (
    <View style={styles.container}>
      <TabHeader
        heading={Labels.exploreScreen.NearBy}
        selectedTitle={tabName} tabSelectedItem={tabItemPress}
        tabHeaders={[Labels.exploreScreen.Games, Labels.exploreScreen.Courts, Labels.exploreScreen.Friends]}>
      </TabHeader>
      <Text
          content={Labels.exploreScreen.GamesNearBy}
          fontFamily={Fonts.workSans}
          fontSize={FontSizes.fontLarge2}
          fontWeight={FontWeight.medium}
          style={[styles.gamesNearByTitleStyle, globalStyles.header2]}
        />
        
    </View>
  );
};
export default GameFeed;
