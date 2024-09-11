import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Labels } from '../../../constants/labels';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, Fonts } from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import ListItem from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { ListItemProps } from '@screens/HomeFeed/GamesNearYou/Types/types';
import { GamesNearList, ProfileImages } from '../../../data/DummyDataList';
import { FavouriteSelected } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';

const GameFeed = () => {
  const [listData, setListData] = useState(GamesNearList);
  const createGame = () => {}

  const getNearByContent = () => {
    switch (listData.length) {
      case 0:
        return `No ${Labels.exploreScreen.Game}s ${Labels.exploreScreen.NearBy}`
      case 1:
        return `1 ${Labels.exploreScreen.Game} ${Labels.exploreScreen.NearBy}`
      default:
        return `${listData.length} ${Labels.exploreScreen.Game}s ${Labels.exploreScreen.NearBy}`
    }
  }

  const locationListHeader = () => {
    return (
      <ProfileCircleHeader
        ProfileImages={ProfileImages}
        title={Labels.exploreScreen.People}
        subTitle={Labels.exploreScreen.WantToPlay}
      />
    )
  }

  const noGameNearby = () => (
    <TextButtonRow 
      note={Labels.exploreScreen.NoGame}
      buttonName={Labels.exploreScreen.CreateGame}
      onButtonPress={createGame}
    />
  )

  return (
    <View style={styles.container}>
      <Text
        content={getNearByContent()}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge2}
        style={[styles.gamesNearByTitleStyle, globalStyles.header2]}
      />

      <FlatList
        data={listData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }: ListItemProps) => 
          <ListItem 
            item={item} 
            leftIcon={<FavouriteSelected />} 
          />
        }
        ListHeaderComponent={locationListHeader}
        ListEmptyComponent={noGameNearby}
        contentContainerStyle={styles.flatlistStyle}
      />
    </View>
  );
};
export default GameFeed;
