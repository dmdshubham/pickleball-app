import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DummyData } from  '../../../data/NewsDummyList';
import ListItem from './ListItem/ListItem';
import { ListItemProps } from './Types/types';

const NewsList = () => {

    const [listData, setListData] = useState(DummyData)

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={listData}
                extraData={listData} 
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item } : ListItemProps) => <ListItem item={item} />} />
        </View>
    );
};
export default NewsList;

