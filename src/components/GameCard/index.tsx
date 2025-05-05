import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
  ToastEnumType,
  Timeout,
} from '@constants/common';
import * as screens from '@constants/screens';
import { Buttons } from '@constants/labels';
import { GameCardProps } from './types';
import GameCardHeader from './GameCardHeader';
import GameCardDetails from './GameCardDetails';
import { navigate } from '@utils/navUtils';
import { isGuestUser } from '@utils/authRoles';
import { useJoinGame } from '@redux/hooks/useJoinGame';
import SendButton from '@assets/images/sendButton';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useGameRequest } from '@redux/hooks/useGameRequest';

const GameCard = ({
  item,
  closePopup,
  showSignupModal,
  isGameRequest,
  gameRequestBy,
}: GameCardProps) => {
  const { joinGameWithCode, joinGameData, loading, gameJoiningCode } =
    useJoinGame();
  const isGuestLogin = isGuestUser();
  const [isUserJoined, setIsUserJoined] = useState(item.is_joined);
  const { accpetGameRequest, rejectGameRequest } = useGameRequest();

  const showGameInfo = () => {
    closePopup && closePopup();
    navigate(screens.GAME_INFO, {
      gameDetails: item,
      isGameRequest: isGameRequest,
    });
  };

  useEffect(() => {
    if (joinGameData && gameJoiningCode === item.joining_code) {
      setIsUserJoined(true);
    }
  }, [joinGameData, loading]);

  const onJoinGame = () => {
    if (isGuestLogin) {
      showSignupModal ? showSignupModal() : null;
    } else {
      joinGameWithCode(item.joining_code);
    }
  };

  const deleteGameRequest = () => {
    closePopup && closePopup();
    rejectGameRequest(item.id ?? 0);
  };
  const confirmGameRequest = () => {
    closePopup && closePopup();
    accpetGameRequest(item.id ?? 0);
  };

  const openGameChat = () => {
    closePopup && closePopup();
    if (item?.channel_url) {
      navigate(screens.GROUP_CHANNEL, {
        channelUrl: item?.channel_url,
      });
    } else {
      ShowGlobalToast(
        'Alert.cannotAccessTheChannel',
        ToastEnumType.error,
        Timeout.timeout2Sec,
        ToastEnumType.modal,
      );
    }
  };

  const viewJoinGameBtn = () => (
    <View style={styles.buttonsView}>
      <Button
        width={Percentages.percent45}
        title={'Labels.homeFeed.View'}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={showGameInfo}
      />
      {isUserJoined ? (
        <TouchableOpacity onPress={openGameChat}>
          <SendButton />
        </TouchableOpacity>
      ) : (
        <Button
          width={Percentages.percent45}
          color={Color.chineseBlack}
          title={'Labels.homeFeed.Join'}
          role={ButtonRole.primary}
          loading={loading}
          onPress={onJoinGame}
        />
      )}
    </View>
  );

  const deleteConfirmGameRqstBtn = () => (
    <View style={styles.buttonsView}>
      <Button
        width={Percentages.percent45}
        title={Buttons.REJECT}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={deleteGameRequest}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={Buttons.ACCEPT}
        role={ButtonRole.primary}
        onPress={confirmGameRequest}
      />
    </View>
  );

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.listMainView}>
      <GameCardHeader
        item={item}
        isGameRequest={isGameRequest}
        gameRequestBy={gameRequestBy}
      />
      <View style={styles.listFooterView}>
        <GameCardDetails item={item} isGameRequest={isGameRequest} />
        {isGameRequest ? deleteConfirmGameRqstBtn() : viewJoinGameBtn()}
      </View>
    </TouchableOpacity>
  );
};

export default GameCard;
