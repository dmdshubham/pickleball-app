import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { ButtonRole, Color, CountInt, Opacity, Percentages } from '@constants/common';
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
import { GameInviteLink } from '../../../data/DummyDataList';
import { navigate, reset } from '@utils/navUtils';
import { CREATE_NEW_GAME, GAME_INFO } from '@constants/screens';
import { useRoute } from '@react-navigation/native';
import { foramtDateToTime, formatDate } from '@utils/commonUtils';
import { useTranslation } from 'react-i18next';
import * as screens from '@constants/screens';
import { changeApiGameObj, getMaxPlayer } from '../../../models/gameModel';
import { KeyboardPersistTapsEnum } from '@enums/ENUM';
import { DATE_FORMATS } from '@constants/formats';


const formatSkillLevel = (level: number): string => {
  return level % 1 === 0 ? `${level}.0` : level?.toString();
};

const NewGameSuccess = () => {
  const route = useRoute();
  const { response } = route.params;

  const gameType = response?.is_private ? 'Private' : 'Public';
  const playersCount = getMaxPlayer(response?.max_players);
  const formattedDate = formatDate(response?.start_date, DATE_FORMATS.dddDDMMMM);
  const minRating = formatSkillLevel(response?.skill_min_level);
  const maxRating = formatSkillLevel(response?.skill_max_level);
  const game_format = response?.game_format?.game_format;
  const loc_name = response?.location_details?.court_name;
  const gameDetails = `${loc_name} . ${gameType} . ${CountInt.count1}/${playersCount}`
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

  const { t } = useTranslation();

  return (
    <ImageBackground image={INVITE_SUCCESS} startShadow={Opacity.opacity1}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        keyboardShouldPersistTaps={KeyboardPersistTapsEnum.HANDLED}>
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
            content={`${foramtDateToTime(response?.start_date)} - ${foramtDateToTime(response?.end_date)}`}
            style={styles.dateText}
          />
          <Text
            content={gameDetails}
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
              reset(screens.HOME_FEED);
              navigate(screens.GAME_FEED);
              setTimeout(() => {  // Added for switch to game tab.
                navigate(screens.EXPLORE_FEED, {isExploreGames : true});
              }, 0);
            }}
            rightImageComponent={<ArrowRight />}
            width={Percentages.hundred}
            title={'Buttons.FIND_NEARBY_GAMES'}
            role={ButtonRole.transparentContainerYellowWithRightIcon}
            color={Color.white}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default NewGameSuccess;
