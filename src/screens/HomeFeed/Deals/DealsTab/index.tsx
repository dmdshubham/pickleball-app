import React, { } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';

const DealsTab = () => {

    return (
        <View style={styles.container}>
            <FilterTags />
            <DealsListing />
        </View>
    );
};
export default DealsTab;