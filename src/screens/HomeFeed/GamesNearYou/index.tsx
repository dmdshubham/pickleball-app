import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CloseYellow, PickleballYellow } from '@assets/images';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { GamesNearList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import { Labels } from '@constants/labels';
import { closeButtonProps, LocationListItemProps } from './Types/types';

const GamesNearYou = ({ handleClose, onLocationPress }: closeButtonProps) => {
  const [listData, setListData] = useState(GamesNearList);

  const renderLocationCard = ({ item } : LocationListItemProps) => (
    <ListItem
      item={item} 
      onCardPress={()=>{
        handleClose()
        onLocationPress(item)
      }}
    />
  )
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.topHeadingView}>
            <PickleballYellow />
            <View style={styles.headingTitleView}>
              <Text
                content={'13 ' + Labels.homeFeed.Games_near_you}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
              />
              <Text
                content={
                  '6 ' +
                  Labels.exploreScreen.Games +
                  ' . ' +
                  '7 ' +
                  Labels.homeFeed.Open_play
                }
                fontFamily={Fonts.sfProSemibold}
                fontSize={FontSizes.fontSmall2}
                style={styles.countStyle}
              />
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={styles.closeImgStyle}>
              <CloseYellow />
            </TouchableOpacity>
          </View>

          <FlatList
            data={listData}
            extraData={listData} 
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            style={styles.listMainStyle}
            renderItem={renderLocationCard} />
        </View>
      </View>
    </ModalView>
  );
};
export default GamesNearYou;
