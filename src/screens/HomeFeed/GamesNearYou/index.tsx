import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CloseYellow, PickleballYellow } from '@assets/images';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import ListItem from './ListItem/ListItem';
import { closeButtonProps } from './Types/types';
import { useExploreGame } from '@redux/hooks/useExploreGame';
import { useTranslation } from 'react-i18next';
import { changeApiLocationObj } from '../../../models/recentCourtsModel';

const GamesNearYou = ({ handleClose, onLocationPress }: closeButtonProps) => {
  const { t } = useTranslation();
  const { nearByGameData } = useExploreGame();

  const renderLocationCard = ({ item }: any) => {
    const locationDetails = {
      ...item.location,
      total_game_count: item?.games ? item?.games?.length : 0,
    };
    const gameLists = {
      location: locationDetails,
      games: item.games
    }
    return (
    <ListItem
      item={changeApiLocationObj(locationDetails)}
      onCardPress={()=>{
        handleClose()
        onLocationPress(gameLists)
      }}
    />
  )
}
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.topHeadingView}>
            <PickleballYellow />
            <View style={styles.headingTitleView}>
              <Text
                content={`${nearByGameData.total_game_count} ${t('Labels.homeFeed.Games_near_you')}`}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
              />
               <View style={styles.flexDirRow}>
                <Text
                  content={`${nearByGameData.total_game_count} ${t('Labels.exploreScreen.Games')}`}  // TODO: Needs to be replaced with private game count, API change required 
                  fontFamily={Fonts.sfProSemibold}
                  fontSize={FontSizes.fontSmall2}
                />
                <View style={globalStyles.dotSeperator} />
                <Text
                  content={`${ nearByGameData.total_game_count} ${t('Labels.homeFeed.Open_play')}`}
                  fontFamily={Fonts.sfProSemibold}
                  fontSize={FontSizes.fontSmall2}
                />
              </View>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={styles.closeImgStyle}>
              <CloseYellow />
            </TouchableOpacity>
          </View>

          <FlatList
            data={nearByGameData?.locations ?? []}
            extraData={nearByGameData?.location ?? []} 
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
