import React from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import NearbyHorizontalList from '../NearbyHorizontalList';
import NearbyGridView from '../NearbyGridView';

const NearbyTab = () => {
  return (
    <ScrollView style={styles.container}>
        <NearbyGridView />
        <NearbyHorizontalList />
        <View style={styles.bottomContainer} />
    </ScrollView>
  );
};
export default NearbyTab;
