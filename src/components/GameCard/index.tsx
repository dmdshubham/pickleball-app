import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import { ButtonRole, Percentages, Color } from '@constants/common';
import * as screens from '@constants/screens';
import { Buttons, Labels } from '@constants/labels';
import { GameCardProps } from './types';
import GameCardHeader from './GameCardHeader';
import GameCardDetails from './GameCardDetails';
import { navigate } from '@utils/navUtils';
import { isGuestUser } from '@utils/authRoles';
import { GameMemberList } from '../../data/DummyDataList';

const GameCard = ({
  item,
  closePopup,
  showSignupModal,
  isGameRequest,
  gameRequestBy,
}: GameCardProps) => {
  const isGuestLogin = isGuestUser();
  const showGameInfo = () => {
    closePopup && closePopup();
    navigate(screens.GAME_INFO, {
      gameDetails: item,
    });
  };

  const onJoinGame = () => {
    closePopup && closePopup();
    if (isGuestLogin) {
      showSignupModal ? showSignupModal() : null;
    }
    // TODO: join game logic
    else {
      navigate(screens.GAME_INFO, {
        gameDetails: item,
      });
    }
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
        title={'Labels.homeFeed.Join'}
        role={ButtonRole.primary}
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
