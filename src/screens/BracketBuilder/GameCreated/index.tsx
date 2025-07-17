import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { EmptyFriendsIcon } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ProfileRatingCard from '@components/ProfileRatingCard';
import { Color, CountInt, Fonts, FontSizes, Timeout } from '@constants/common';
import { useGameRequest } from '@redux/hooks/useGameRequest';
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
  fetchPickupGamePlayerList,
  getSingleGameDayDetails,
  putUpdateGameDayStatus,
} from '@redux/reducers/bracketsSlice';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { PickupGamePlayerListProps } from '../../../types/common';
import NoInviteIcon from '@assets/images/noInviteIcon';

interface RenderProfileProps {
  item: {
    dupr_id: string;
    email: string;
    first_name: string;
    last_name: string;
    name_suffix: string;
    profile_image: string;
    rating_doubles: number;
    rating_singles: number;
    rating_skinny_singles: number;
    status: string;
    uuid: string;
    viewable: boolean;
    city: string;
    state_abbreviation: string;
    country_abbreviation: string;
    phone: string;
  };
}

const GamesCreated = ({
  isGameAccepted,
  isOrganizer,
  gameDayData,
  isInviteEnable,
  isPrivateGame,
  isRepeated,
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
    useState<PickupGamePlayerListProps>();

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
        _handleGamePlayerList(BracketBuilderEnum.PLAYING, CountInt.count1);
      }
    }, [gameId, gameDayId]),
  );

  const _handleGamePlayerList = useCallback(
    (tab_status: string, offset: number) => {
      setIsPlayerListLoading(true);
      dispatch(
        fetchPickupGamePlayerList({
          game_day_id: gameDayId,
          status: tab_status,
          page: offset,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGamePlayerListInfo(res.payload as PickupGamePlayerListProps);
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
            _handleGamePlayerList(BracketBuilderEnum.PLAYING, CountInt.count1);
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

  const handleStatusButton = (player_status: string, user_id: string) => {
    if (player_status === BracketBuilderEnum.PLAYING) {
      _handleUpdateGameDayStatus(updateStatusApiEnum.not_paying, user_id);
    }
  };

  const renderProfiles = ({ item }: RenderProfileProps) => {
    const userDetails = {
      userName:
        item?.first_name + ' ' + item?.last_name + ' ' + item?.name_suffix,
      userId: item?.uuid,
      profileImage: item?.profile_image,
      ratings: `D: ${fixUserDuprRating(item?.rating_doubles)}  S: ${fixUserDuprRating(item?.rating_singles)}  SS: ${fixUserDuprRating(item?.rating_skinny_singles)}`,
    };

    const isLoggedInUser =
      userDetails.userId?.toLowerCase() === userData?.uuid?.toLowerCase();
    if (isLoggedInUser) {
      userDetails.userName = t('Labels.setStatus.You');
    }
    const showStatusButtons = isOrganizer
      ? true
      : !isOrganizer &&
          isLoggedInUser &&
          item?.status !== BracketBuilderEnum.PENDING
        ? true
        : false;

    return (
      <ProfileRatingCard
        userDetails={userDetails}
        allowStatusChangeOption={!hideStatusChangeOption && showStatusButtons}
        buttonTitle={'Buttons.OPT_OUT'}
        onPressButton={() => {
          handleStatusButton(item.status, item?.uuid);
        }}
        buttonIndicator={loadingButtons[item?.uuid]}
        style={styles.playerContainerStyle}
        ratingContainerStyle={styles.playerRatingContainer}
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
      _handleGamePlayerList(BracketBuilderEnum.PLAYING, CountInt.count1);
      setTimeout(() => {
        setRefreshing(false);
      }, Timeout.Timeout700);
    }
  };

  return (
    <CommonSafeAreaView style={styles.safeArea}>
      {isPlayerListLoading ? (
        <ActivityIndicatorComponent
          visible={isPlayerListLoading}
          withModal={false}
        />
      ) : (
        <View style={globalStyles.flex1}>
          <FlatList
            data={gamePlayerListInfo?.list}
            extraData={gamePlayerListInfo?.list}
            scrollEnabled={true}
            keyExtractor={item => item?.uuid?.toString()}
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
    </CommonSafeAreaView>
  );
};

export default GamesCreated;
