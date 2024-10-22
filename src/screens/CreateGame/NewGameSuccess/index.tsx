import React from 'react';
import { View } from 'react-native';
import { ButtonRole, Color, Opacity, Percentages } from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import ImageBackground from '@components/ImageBackground';
import { INVITE_SUCCESS, PlusBlack, PlusWhite } from '@assets/images';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import SendButton from '@assets/images/sendButton';
import InviteLink from '@components/InviteLink';
import {
  createdGameInfo,
  GameInviteLink,
  SinglesNewsDummyList,
} from '../../../data/DummyDataList';
import { navigate } from '@utils/navUtils';
import { CREATE_NEW_GAME, GAME_INFO } from '@constants/screens';

const NewGameSuccess = () => {
  const handleNewGroup = () => {};

  const handleNewGame = () => {
    navigate(CREATE_NEW_GAME, { isEdit: false });
  };

  const handleViewGame = () => {
    navigate(GAME_INFO, { gameDetails: SinglesNewsDummyList[0] });
  };

  return (
    <ImageBackground image={INVITE_SUCCESS} startShadow={Opacity.opacity1}>
      <View style={styles.modalView}>
        <Text
          content={'Labels.gameScreen.gameCreated'}
          style={globalStyles.primaryText}
        />
        <Text content={createdGameInfo.formate} style={styles.subHeading} />
        <Text content={createdGameInfo.date} style={styles.dateText} />
        <Text
          content={createdGameInfo.gameDetail}
          style={styles.gameInfoText}
        />
        <View style={styles.btnLogin}>
          <Button
            onPress={handleViewGame}
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={'Labels.homeFeed.View'}
            role={ButtonRole.primary}
          />
          <SendButton />
        </View>
      </View>

      <View style={styles.secondModalView}>
        <InviteLink link={GameInviteLink} />

        <View style={styles.btnLogin}>
          <Button
            onPress={handleNewGroup}
            sideImageComponent={<PlusWhite />}
            width={Percentages.percent48}
            title={'Buttons.NEW_GROUP'}
            role={ButtonRole.transparentContainerActive}
            color={Color.white}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            onPress={handleNewGame}
            sideImageComponent={<PlusBlack />}
            width={Percentages.percent48}
            color={Color.chineseBlack}
            title={'Buttons.NEW_GAME'}
            role={ButtonRole.primary}
          />
          <TextWrapper style={styles.spacingBtns} />
        </View>
      </View>
    </ImageBackground>
  );
};

export default NewGameSuccess;
