import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DummyData } from '../../../../../data/SinglesNewsDummyList';
import SinglesDoublesNewsCard from '@components/SinglesDoublesNewsCard';
import NewsVideoView from '../NewsVideoView';

const SinglesNews = () => {

    const [listData, setListData] = useState(DummyData)

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={listData}
                renderItem={({ item }) => <View>
                    <SinglesDoublesNewsCard item={item} />
                    <NewsVideoView />
                </View>
                }>
            </FlatList>
        </View>
    );
};
export default SinglesNews;