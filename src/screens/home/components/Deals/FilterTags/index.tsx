import React, { useState} from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem';

const FilterTags = () => {

    const [listData, setListData] = useState([
        {title: 'All', isSelected: false},
        {title: 'Gear', isSelected: false},
        {title: 'Courts', isSelected: false},
        {title: 'bat', isSelected: false},
        {title: 'Gear2', isSelected: false},
    ])

    return (
        <View style={styles.container}>
            <FlatList
                data={listData}
                horizontal
                contentContainerStyle={styles.flatlistStyle}
                renderItem={({ item, index }) => <ListItem setListData={setListData} data={listData} indexx={index} itemm={item} />}>
            </FlatList>
        </View>
    );
};
export default FilterTags;