import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem';
import { DummyData } from '../../../../../data/FilterDummyList'

const FilterTags = () => {

    const [listData, setListData] = useState(DummyData)

    return (
        <View style={styles.container}>
            <FlatList
                data={listData}
                horizontal
                contentContainerStyle={styles.flatlistStyle}
                renderItem={({ item, index }) =>
                    <ListItem setListData={setListData} data={listData} index={index} item={item} />}>
            </FlatList>
        </View>
    );
};
export default FilterTags;