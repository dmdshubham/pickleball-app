import React, { } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import NearbyHorizontalList from '../NearbyHorizontalList';
import NearbyGridView from '../NearbyGridView';

const NearbyTab = () => {

    return (
        <View style={styles.container}>
            <NearbyGridView />
            <NearbyHorizontalList />
        </View>
    );
};
export default NearbyTab;