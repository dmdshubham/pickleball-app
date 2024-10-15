import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CloseYellow, Tournaments_near, TableList } from '@assets/images';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { NearbyDummyList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import { Labels } from '@constants/labels';
import { closeButtonProps, ListItemProps } from './Types/types';

const TournamentsNearYou = ({ handleCloseTournaments }: closeButtonProps) => {
  const [listData, setListData] = useState(NearbyDummyList);

  const registerTournament = () => {
    
  }
  const renderTournament = ({ item } : ListItemProps) => {
    return(
      <ListItem
        item={item} 
        onRegiterPress={registerTournament}
      />
    )
  }
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.topHeadingView}>
            <View style={styles.tourImgView}>
              <Tournaments_near />
              <View style={styles.tableImgView}>
                <TableList />
              </View>
            </View>
            <View style={styles.headingTitleView}>
              <Text
                content={'3 ' + Labels.homeFeed.Tournaments_near_you}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
              />
            </View>
            <TouchableOpacity
              onPress={handleCloseTournaments}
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
            renderItem={renderTournament}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default TournamentsNearYou;
