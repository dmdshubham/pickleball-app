import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DummyData } from  '../../../data/NewsDummyList';
import ListItem from './ListItem/ListItem';

const NewsList = () => {

    const [listData, setListData] = useState(DummyData)

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={listData}
                renderItem={({ item }) => <ListItem item={item} />}>
            </FlatList>
        </View>
    );
};
export default NewsList;

