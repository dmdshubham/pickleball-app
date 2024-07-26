import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DummyData } from '../../../../../data/DealsDummyList'
import ListItem from './ListItem';
import PurchaseCard from './PurchaseCard';

const DealsListing = () => {

    const [listData, setListData] = useState(DummyData)

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={listData}
                contentContainerStyle={styles.flatlistStyle}
                renderItem={({ item }) =>
                    <View>
                        <ListItem item={item} />
                        <PurchaseCard item={item} />
                    </View>
                }>
            </FlatList>
        </View>
    );
};
export default DealsListing;

