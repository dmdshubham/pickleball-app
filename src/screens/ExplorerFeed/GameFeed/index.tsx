import React, { useState } from 'react';
import { View, Text as RNText } from 'react-native';
import TabHeader from '../../../components/TabHeader';
import { Labels } from '../../../constants/labels';
import { styles } from './styles'
import globalStyles from '@styles/globalStyles';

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

      <RNText style={[{ marginTop: 20 }, globalStyles.header2]}>15 games nearby</RNText>
    </View>
  );
};

export default GameFeed;
