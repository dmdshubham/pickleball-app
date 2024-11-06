import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import { ButtonRole, Percentages, Color } from '@constants/common';
import * as screens from '@constants/screens';
import { Buttons } from '@constants/labels';
import { GameCardProps } from './types';
import GameCardHeader from './GameCardHeader';
import GameCardDetails from './GameCardDetails';
import { navigate } from '@utils/navUtils';
import { isGuestUser } from '@utils/authRoles';
import { useJoinGame } from '@redux/hooks/useJoinGame';

const GameCard = ({
  item,
  closePopup,
  showSignupModal,
  isGameRequest,
  gameRequestBy,
}: GameCardProps) => {
  const { joinGameWithCode, joinGameData, loading, gameJoiningCode } = useJoinGame()
  const isGuestLogin = isGuestUser();
  const [isUserJoined, setIsUserJoined] = useState(false) // TODO - isAlready joined logic from backend.
  const showGameInfo = () => {
    closePopup && closePopup();
    navigate(screens.GAME_INFO, {
      gameDetails: item,
    });
  };

  useEffect(()=>{
    if(joinGameData && gameJoiningCode === item.joining_code){
      setIsUserJoined(true)
    }
  }, [joinGameData, loading])

  const onJoinGame = () => {
    if (isGuestLogin) {
      showSignupModal ? showSignupModal() : null;
    }
    joinGameWithCode(item.joining_code)
  };

  const deleteGameRequest = () => {};
  const confirmGameRequest = () => {};

  const viewJoinGameBtn = () => (
    <View style={styles.buttonsView}>
      <Button
        width={Percentages.percent45}
        title={'Labels.homeFeed.View'}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={showGameInfo}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={isUserJoined ? 'Labels.homeFeed.Joined' : 'Labels.homeFeed.Join'}
        role={ButtonRole.primary}
        disabled={isUserJoined}
        loading={loading}
        onPress={onJoinGame}
      />
    </View>
  );

  const deleteConfirmGameRqstBtn = () => (
    <View style={styles.buttonsView}>
      <Button
        width={Percentages.percent45}
        title={Buttons.DELETE}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={deleteGameRequest}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={Buttons.CONFIRM}
        role={ButtonRole.primary}
        onPress={confirmGameRequest}
      />
    </View>
  );

  return (
    <View style={styles.listMainView}>
      <GameCardHeader
        item={item}
        isGameRequest={isGameRequest}
        gameRequestBy={gameRequestBy}
      />
      <View style={styles.listFooterView}>
        <GameCardDetails item={item} />
        {isGameRequest ? deleteConfirmGameRqstBtn() : viewJoinGameBtn()}
      </View>
    </View>
  );
};

export default GameCard;
