import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '../../../components/TabHeader';
import { Labels } from '../../../constants/labels';
import { styles } from './styles'
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, FontWeight, Fonts, IconSize, Position, Spacing } from '../../../constants/common';

const GameFeed = () => {
  const [tabName, setTab] = useState(Labels.exploreScreen.games)
  const tabItemPress = (itemName: any) => {
    setTab(itemName)
  }
  return (
    <View style={styles.container}>
      <TabHeader
        heading={Labels.exploreScreen.nearBy}
        selectedTitle={tabName} tabSelectedItem={tabItemPress}
        tabHeaders={[Labels.exploreScreen.games, Labels.exploreScreen.courts, Labels.exploreScreen.friends]}>
      </TabHeader>
      <Text
          content={Labels.exploreScreen.gamesNearBy}
          fontFamily={Fonts.workSans}
          fontSize={FontSizes.fontLarge2}
          fontWeight={FontWeight.medium}
          style={[styles.gamesNearByTitleStyle, globalStyles.header2]}
        />
    </View>
  );
};
export default GameFeed;
