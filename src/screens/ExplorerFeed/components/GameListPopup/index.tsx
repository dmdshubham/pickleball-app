import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { gameListPopupProps } from './types';
import GameCard from '@components/GameCard';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { changeApiGameObj } from '../../../../models/gameModel';
import TextButtonRow from '@components/TextButtonRow';
import { isGuestUser } from '@utils/authRoles';
import { push } from '@utils/navUtils';
import * as screens from '../../../../constants/screens';
import { FlatList } from 'react-native-gesture-handler';

const GameListPopup = ({
  handleClose,
  selectedLocation,
  showSignupModal,
  gameList = [],
}: gameListPopupProps) => {
  const [listData, setListData] = useState(gameList);
  const isGuestLogin = isGuestUser();

  const renderGameCard = ({ item }: any) => (
    <GameCard
      item={changeApiGameObj(item)}
      closePopup={handleClose}
      showSignupModal={handleSignup}
    />
  );

  const handleSignup = () => {
    handleClose();
    showSignupModal && showSignupModal();
  };

  const createGame = () => {
    handleClose();
    if (isGuestLogin) {
      showSignupModal;
    } else {
      push(screens.CREATE_NEW_GAME, { isEdit: false });
    }
  };

  const noGameNearby = () => (
    <TextButtonRow
      note={'Labels.exploreScreen.NoGame'}
      buttonName={'Labels.exploreScreen.CreateGame'}
      onButtonPress={createGame}
    />
  );

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          <LocationCard
            item={selectedLocation}
            onCardPress={() => {}}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            showsVerticalScrollIndicator={false}
            data={listData}
            extraData={listData}
            keyExtractor={(item, index) => index.toString()}
            style={styles.listMainStyle}
            renderItem={renderGameCard}
            ListEmptyComponent={noGameNearby}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default GameListPopup;
