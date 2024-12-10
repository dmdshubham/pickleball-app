import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ButtonRole, Color, Opacity, Percentages } from '@constants/common';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import ImageBackground from '@components/ImageBackground';
import {
  ArrowRight,
  INVITE_SUCCESS,
  PlusBlack,
  PlusWhite,
} from '@assets/images';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import SendButton from '@assets/images/sendButton';
import InviteLink from '@components/InviteLink';
import {
  GameInviteLink,
  SinglesNewsDummyList,
} from '../../../data/DummyDataList';
import { navigate } from '@utils/navUtils';
import { CREATE_NEW_GAME, GAME_INFO } from '@constants/screens';
import { useRoute } from '@react-navigation/native';
import { getFormattedTimes } from '@utils/commonUtils';
import { useTranslation } from 'react-i18next';
import * as screens from '@constants/screens';
import { changeApiGameObj } from '../../../models/gameModel';

const formatDate = (startDate: string) => {
  const date = new Date(startDate);
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  };
  return date.toLocaleDateString('en-US', options);
};

const formatSkillLevel = (level: number): string => {
  return level % 1 === 0 ? `${level}.0` : level?.toString();
};

const NewGameSuccess = () => {
  const route = useRoute();
  const { response } = route.params;

  const gameType = response?.is_private ? 'Private' : 'Public';
  const playersCount = response?.max_players;
  const formattedDate = formatDate(response?.start_date);
  const minRating = formatSkillLevel(response?.skill_min_level);
  const maxRating = formatSkillLevel(response?.skill_max_level);
  const game_format = response?.game_format?.game_format;
  const loc_name = response?.location_details?.court_name;

  const handleNewGame = () => {
    navigate(CREATE_NEW_GAME, { isEdit: false });
  };

  const handleNewGroup = () => {
    navigate(screens.CREATE_GROUP);
  };

  const handleViewGame = () => {
    let gameObj = changeApiGameObj(response);
    navigate(GAME_INFO, { gameDetails: gameObj });
  };

  const times = getFormattedTimes(response);
  const { t } = useTranslation();

  return (
    <ImageBackground image={INVITE_SUCCESS} startShadow={Opacity.opacity1}>
      <View style={styles.modalView}>
        <Text
          content={'Labels.gameScreen.gameCreated'}
          style={globalStyles.primaryText}
        />
        <Text
          content={`${game_format} ${minRating}-${maxRating}`}
          style={styles.subHeading}
        />
        <Text content={formattedDate} style={styles.dateText} />
        <Text
          content={`${times?.start_time} - ${times.end_time}`}
          style={styles.dateText}
        />
        <Text
          content={`${loc_name} . ${gameType} . ${playersCount} ${t('Labels.gameScreen.players')}`}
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
          <TouchableOpacity
            activeOpacity={Opacity.opacity7}
            onPress={() => {
              if (response?.channel_url) {
                navigate(screens.GROUP_CHANNEL, {
                  channelUrl: response?.channel_url,
                });
              }
            }}>
            <SendButton />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.secondModalView}>
        <InviteLink link={GameInviteLink + response?.joining_code} />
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
        <Button
          onPress={() => {
            navigate(screens.HOME_FEED, {
              screen: t('Labels.homeFeed.Nearby'),
            });
          }}
          rightImageComponent={<ArrowRight />}
          width={Percentages.hundred}
          title={'Buttons.FIND_NEARBY_GAMES'}
          role={ButtonRole.transparentContainerYellowWithRightIcon}
          color={Color.white}
        />
      </View>
    </ImageBackground>
  );
};

export default NewGameSuccess;
