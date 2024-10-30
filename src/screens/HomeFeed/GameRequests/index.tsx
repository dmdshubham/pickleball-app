import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { gameRequestPopupProps } from './types';
import GameCard from '@components/GameCard';
import { changeApiGameObj } from '../../../models/gameModel';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { useTranslation } from 'react-i18next';
import { GameMemberList, ProfileImages, SinglesNewsDummyList } from '../../../data/DummyDataList';

const GameRequestPopup = ({
  handleClose,
}: gameRequestPopupProps) => {
  const [listData, setListData] = useState(SinglesNewsDummyList);
  const { t } = useTranslation();

  const renderGameCard = ({ item }: any) => (
    <GameCard
      item={item}
      closePopup={handleClose}
      isGameRequest={true}
      gameRequestBy={GameMemberList[0]}
    />
  );

  const gameRequestHeader = () => {
    return (
      <ProfileCircleHeader
        ProfileImages={ProfileImages}
        title={t('Labels.exploreScreen.Game')}
        subTitle={t('Labels.homeFeed.Requests')}
        isPopupHeader
        onClosePress={handleClose}
        onPressHeader={() => {}}
      />
    );
  };

  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          {gameRequestHeader()}
          <FlatList
            data={listData}
            extraData={listData}
            keyExtractor={(item, index) => index.toString()}
            style={styles.listMainStyle}
            renderItem={renderGameCard}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default GameRequestPopup;
