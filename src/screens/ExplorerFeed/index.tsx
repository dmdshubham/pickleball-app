import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '../../components/TabHeader';
import { Labels } from '../../constants/labels';
import { styles } from './styles';
import Text from '../../components/Text';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Dimension, Fonts } from '@constants/common';

import GameFeed from './GameFeed';

const ExploreFeed = () => {
  const [tabName, setTab] = useState(Labels.exploreScreen.Games);

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
  };
  return (
    <View style={styles.container}>
      <Text
        content={Labels.exploreScreen.FindNearBy}
        fontFamily={Fonts.workSansMedium}
        fontSize={Dimension.xSmall3}
      />
      <TabHeader
        heading={Labels.exploreScreen.NearBy}
        selectedTitle={tabName} tabSelectedItem={tabItemPress}
        tabHeaders={[Labels.exploreScreen.Games, Labels.exploreScreen.Courts, Labels.exploreScreen.Friends]}>
      </TabHeader>
      {tabName === Labels.exploreScreen.Games ? (
        <GameFeed />
      ) : tabName === Labels.exploreScreen.Courts ? (
        <GameFeed />
      ) : (
        tabName === Labels.exploreScreen.Friends && 
        <GameFeed />
      )}
    </View>
  );
};
export default ExploreFeed;
