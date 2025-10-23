import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import ProfileRatingCard from '@components/ProfileRatingCard';
import { Color, CountInt, Fonts, FontSizes, Timeout } from '@constants/common';
import { AppDispatch, RootState } from '@redux/store';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import { useEffect } from 'react';
import { GameDayTypeProps, GamesCreatedProps } from '../types';
import { createGameCreatedStyles } from './style';
import { fixUserDuprRating, rf } from '@utils/commonUtils';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import Text from '@components/Text';
import { resetGameInvitationsData } from '@redux/reducers/gameRequestSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { resetJoinGameStatus } from '@redux/reducers/inviteToGameSlice';
import {
  BracketBuilderEnum,
  PickupGameStatusType,
  Status,
  updateStatusApiEnum,
} from '@enums/ENUM';
import {
  fetchPickupGamePairPlayers,
  getSingleGameDayDetails,
  putUpdateGameDayStatus,
} from '@redux/reducers/bracketsSlice';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { PickupGamePairPlayerListProps } from '../../../types/common';
import NoInviteIcon from '@assets/images/noInviteIcon';

interface RenderProfileProps {
  item: {
    player_one_uuid: string;
    player_one_email: string;
    player_one_first_name: string;
    player_one_last_name: string;
    player_one_middle_name: string;
    player_one_name_suffix: string;
    player_one_profile_image: string;
    player_one_dupr_id: string;
    player_one_rating_singles: number;
    player_one_rating_doubles: number;
    player_one_rating_skinny_singles: number;
    player_one_city: string;
    player_one_state_abbreviation: string;
    player_one_country_abbreviation: string;
    player_one_phone: number;
    player_two_uuid: string;
    player_two_email: string;
    player_two_first_name: string;
    player_two_last_name: string;
    player_two_middle_name: string;
    player_two_name_suffix: string;
    player_two_profile_image: string;
    player_two_dupr_id: string;
    player_two_rating_singles: number;
    player_two_rating_doubles: number;
    player_two_rating_skinny_singles: number;
    player_two_city: string;
    player_two_state_abbreviation: string;
    player_two_country_abbreviation: string;
    player_two_phone: string;
  };
}

const GamesCreated = ({
  isGameAccepted,
  isOrganizer,
  gameDayData,
  isInviteEnable,
  isPrivateGame,
  isRepeated,
  playerPlayingCount,
}: GamesCreatedProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();
  const styles = createGameCreatedStyles(theme);
  const isFocused = useIsFocused();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const gameId = gameDayData?.PickupGameUUID;
  const gameDayId = gameDayData?.UUID;

  const [isPlayerListLoading, setIsPlayerListLoading] =
    useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loadingButtons, setLoadingButtons] = useState<{
    [key: string]: boolean;
  }>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentGameDay, setCurrentGameDay] = useState<GameDayTypeProps>();
  const [showJoinSuccess, setShowJoinSuccess] = useState<boolean>(false);
  const [gamePlayerListInfo, setGamePlayerListInfo] =
    useState<PickupGamePairPlayerListProps>();

  const hideStatusChangeOption =
    currentGameDay?.Status === PickupGameStatusType.MatchStarted ||
    currentGameDay?.Status === PickupGameStatusType.PoolsCreated ||
    currentGameDay?.Status === PickupGameStatusType.OptIn;

  useEffect(() => {
    if (gameDayData) {
      setCurrentGameDay(gameDayData);
    }
  }, [gameDayData]);

  useEffect(() => {
    return () => {
      dispatch(resetGameInvitationsData());
      dispatch(resetJoinGameStatus());
    };
  }, [isFocused]);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        _handleGamePairPlayerList(gameDayId, CountInt.count1);
      }
    }, [gameId, gameDayId]),
  );

  const _handleGamePairPlayerList = useCallback(
    (game_day_id: string, offset: number) => {
      setIsPlayerListLoading(true);
      dispatch(
        fetchPickupGamePairPlayers({
          game_day_id: game_day_id,
          page: offset,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGamePlayerListInfo(res.payload as PickupGamePairPlayerListProps);
            playerPlayingCount(res.payload?.results?.list?.length);
          }
        })
        .finally(() => setIsPlayerListLoading(false));
    },
    [dispatch, gameDayId],
  );

  const _handleSingleGameDayDetails = (
    game_day_id: string,
    game_id: string,
  ) => {
    setIsLoading(true);
    dispatch(
      getSingleGameDayDetails({
        gameDayId: game_day_id,
        gameId: game_id,
      }),
    )
      .then(res => {
        if (res.meta.requestStatus === Status.FULLFILLED) {
          let response = res.payload as GameDayTypeProps;
          setCurrentGameDay(response);
        }
      })
      .finally(() => setIsLoading(false));
  };

  const _handleUpdateGameDayStatus = (
    updateStatus: string,
    player_id: string,
  ) => {
    if (currentGameDay) {
      setLoadingButtons(prev => ({ ...prev, [player_id]: true }));
      setIsLoading(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: currentGameDay.UUID,
          status: updateStatus,
          player_id: player_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handleGamePairPlayerList(currentGameDay.UUID, CountInt.count1);
            _handleSingleGameDayDetails(
              currentGameDay.UUID,
              currentGameDay.PickupGameUUID,
            );
          }
        })
        .finally(() => {
          setLoadingButtons(prev => {
            const updatedState = { ...prev };
            delete updatedState[player_id];
            return updatedState;
          });
          setIsLoading(false);
        });
    }
  };

  const handleStatusButton = (user_id: string) => {
    _handleUpdateGameDayStatus(updateStatusApiEnum.not_paying, user_id);
  };

  const renderProfiles = ({ item }: RenderProfileProps) => {
    const userDetails = {
      userName:
        item?.player_one_first_name +
        ' ' +
        item?.player_one_last_name +
        ' ' +
        item?.player_one_name_suffix,
      userId: item?.player_one_uuid,
      profileImage: item?.player_one_profile_image,
      ratings: `D: ${fixUserDuprRating(item?.player_one_rating_doubles)}  S: ${fixUserDuprRating(item?.player_one_rating_singles)}  SS: ${fixUserDuprRating(item?.player_one_rating_skinny_singles)}`,
    };
    const partnerUserDetails = {
      partnerUserName:
        item?.player_two_first_name +
        ' ' +
        item?.player_two_last_name +
        ' ' +
        item?.player_two_name_suffix,
      partnerUserId: item?.player_two_uuid,
      partnerProfileImage: item?.player_two_profile_image,
      partnerRatings: `D: ${fixUserDuprRating(item?.player_two_rating_doubles)}  S: ${fixUserDuprRating(item?.player_two_rating_singles)}  SS: ${fixUserDuprRating(item?.player_two_rating_skinny_singles)}`,
    };

    const isLoggedInUser =
      userDetails.userId?.toLowerCase() === userData?.uuid?.toLowerCase();
    if (isLoggedInUser) {
      userDetails.userName = t('Labels.setStatus.You');
    }
    const showStatusButtons = isOrganizer
      ? true
      : !isOrganizer && isLoggedInUser
        ? true
        : false;

    return (
      <ProfileRatingCard
        userDetails={userDetails}
        allowStatusChangeOption={!hideStatusChangeOption && showStatusButtons}
        buttonTitle={'Buttons.OPT_OUT'}
        onPressButton={() => {
          handleStatusButton(item?.player_one_uuid);
        }}
        buttonIndicator={loadingButtons[item?.player_one_uuid]}
        style={styles.playerContainerStyle}
        ratingContainerStyle={styles.playerRatingContainer}
        partnerUserDetails={partnerUserDetails}
        showPartnerPair={
          gamePlayerListInfo?.results.game_partner_type ===
          BracketBuilderEnum.PAIR
        }
        allowPartnerStatusChangeOption={
          !hideStatusChangeOption && showStatusButtons
        }
        partnerButtonIndicator={loadingButtons[item?.player_two_uuid]}
        onPressPartnerButton={() => {
          handleStatusButton(item?.player_two_uuid);
        }}
      />
    );
  };

  const continueJoinGame = () => {
    setShowJoinSuccess(false);
  };

  const undoJoinGame = () => {
    setShowJoinSuccess(false);
  };
  const ListEmptyComponent = () => {
    return (
      <View style={{ alignItems: 'center' }}>
        <NoInviteIcon style={styles.emptyFriendsIcon} />
        <View style={styles.descriptionText}>
          <Text
            content={
              isOrganizer
                ? 'Labels.common.noPlayersOptedInMessage'
                : 'Labels.common.noPlayersOptedYet'
            }
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontMedium1)}
            color={Color.greyDim}
          />
        </View>
      </View>
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    if (gameId && gameDayId) {
      _handleGamePairPlayerList(gameDayId, CountInt.count1);
      setTimeout(() => {
        setRefreshing(false);
      }, Timeout.Timeout700);
    }
  };

  const itemSeparatorComponent = () => (
    <View style={styles.itemSeparatorStyle} />
  );

  return (
    <View style={styles.container}>
      {isPlayerListLoading ? (
        <ActivityIndicatorComponent
          visible={isPlayerListLoading}
          withModal={false}
        />
      ) : (
        <View style={globalStyles.flex1}>
          <FlatList
            data={gamePlayerListInfo?.results?.list ?? []}
            extraData={gamePlayerListInfo?.results?.list}
            scrollEnabled={true}
            keyExtractor={(_, index) => index?.toString()}
            renderItem={renderProfiles}
            contentContainerStyle={styles.playerList}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={ListEmptyComponent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={Color.black}
                colors={[Color.black]}
              />
            }
            ItemSeparatorComponent={itemSeparatorComponent}
          />
        </View>
      )}
      {/* TODO: AS PER THE NEW UI I HAVE COMMENTED THIS BUTTONS */}
      {/* {!isInviteAccepted && (
        <GameNotAcceptedButton
          handlePressAccept={handlePressAccept}
          handlePressDecline={handlePressDecline}
          isBackBtn={false}
          customStyle={styles.bottomBtnContainer}
        />
      )} */}
      {showJoinSuccess && (
        <JoinGameSuccessPopup
          onContinue={continueJoinGame}
          isUndoEnable={false}
          undoJoin={undoJoinGame}
        />
      )}
    </View>
  );
};

export default GamesCreated;
