import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '../../../components/TabHeader';
import { Labels } from '../../../constants/labels';
import { styles } from './styles';
import Courts from './Courts';

const GameFeed = () => {
  const [tabName, setTab] = useState(Labels.exploreScreen.Games);

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
  };

  return (
    <View style={styles.container}>
      <TabHeader
        heading={Labels.exploreScreen.NearBy}
        selectedTitle={tabName}
        tabSelectedItem={tabItemPress}
        tabHeaders={[
          Labels.exploreScreen.Games,
          Labels.exploreScreen.Courts,
          Labels.exploreScreen.Friends,
        ]}></TabHeader>
      {tabName === Labels.exploreScreen.Courts ? <Courts /> : null}
    </View>
  );
};
export default GameFeed;
