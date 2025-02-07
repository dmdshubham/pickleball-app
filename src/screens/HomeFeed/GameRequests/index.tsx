import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { gameRequestPopupProps } from './types';
import GameCard from '@components/GameCard';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { useTranslation } from 'react-i18next';
import { SinglesNewsDummyList } from '../../../data/DummyDataList';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { changeApiGameObj } from '../../../models/gameModel';
import { changeFriendObj } from '../../../models/friendsGameModel';
import { FlatList } from 'react-native-gesture-handler';

const GameRequestPopup = ({ 
  handleClose,
}: gameRequestPopupProps) => {
  const [listData, setListData] = useState(SinglesNewsDummyList);
  const { t } = useTranslation();
  const { gameRequestData } = useGameRequest();

  const renderGameCard = ({ item }: any) => {
    return(
    <GameCard
      item={changeApiGameObj(item.game)}
      closePopup={handleClose}
      isGameRequest={true}
      gameRequestBy={changeFriendObj(item.invited_by_user)}
    />
  )};

  const getFriendsPics = () => {
    let profilePics = []
    if(gameRequestData.data && gameRequestData.data.length){
      profilePics = gameRequestData.data.map((gameRequest)=>
        gameRequest?.invited_by_user?.profile_image ?? ""
      )
    }
    return profilePics
  }

  const gameRequestHeader = () => {
    return (
      <ProfileCircleHeader
        profileImages={getFriendsPics()}
        title={t('Labels.exploreScreen.Game')}
        subTitle={t('Labels.homeFeed.Requests')}
        isPopupHeader
        onClosePress={handleClose}
        onPressHeader={() => {}}
      />
    );
  };

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          {gameRequestHeader()}
          <FlatList
            data={gameRequestData?.data ?? []}
            extraData={listData}
            keyExtractor={(item, index) => index.toString()}
            style={styles.listMainStyle}
            showsVerticalScrollIndicator={false}
            renderItem={renderGameCard}
          />
        </View>
      </View>
    </ModalView>
  );
};

export default GameRequestPopup;
