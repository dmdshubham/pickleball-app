import {
  ActivityIndicator,
  FlatList,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../types/navigationTypes';
import { playerListStyles } from './styles';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  DateFormat,
  Durations,
  Fonts,
  FontSizes,
  LoaderSize,
  Opacity,
  Percentages,
  Spacing,
  ToastEnumType,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { CHAT_USER_DEFAULT_PIC, CrossIcon } from '@assets/images';
import { goBack, navigate } from '@utils/navUtils';
import moment from 'moment-timezone';
import Button from '@components/Button';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { startCase } from 'lodash';
import { StatusUpdateSheet } from '../components/StatusUpdateSheet';
import { useCallback, useEffect, useState } from 'react';
import {
  BracketBuilderEnum,
  PickupGameStatusType,
  Status,
  updateStatusApiEnum,
} from '@enums/ENUM';
import { putUpdateGameDayStatus } from '@redux/reducers/bracketsSlice';
import { pickupGameInvitations } from '@redux/reducers/gameRequestSlice';
import { GameInvitationsTypeProps } from '../../../types/common';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { USER_PROFILE } from '@constants/screens';
import { ShowGlobalToast } from '@utils/toastProvider';

type PlayerListRouteProp = RouteProp<RootStackParamList, 'PlayerList'>;

interface RenderItemPropsTypes {
  item: {
    email: string;
    first_name: string;
    handle: string | null;
    last_name: string;
    profile_image: string;
    status: string;
    uuid: string;
    viewable: boolean;
  };
  index: number;
}
interface GameDayStatusInfoProps {
  gameDayStartDate?: string;
  gameId?: string;
  gameDayId?: string;
  userStatus?: string;
  isWaiting?: boolean;
  playerId?: string;
}

interface FilterListTypeProps {
  count: number;
  list: {
    email: string;
    first_name: string;
    handle: string | null;
    last_name: string;
    profile_image: string;
    status: string;
    uuid: string;
  }[];
}

const PlayerList = () => {
  const route = useRoute<PlayerListRouteProp>();
  const { gameInvitations, setGameInvitationsData } = useGameRequest();
  const { dispatch } = useGetPickupGameDetails();
  const {
    statusInfo,
    gameDayDate,
    gameDayId,
    gameId,
    isOrganizer,
    hideStatusButton,
  } = route.params;
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const [showStatusUpdateModal, setShowStatusUpdateModal] =
    useState<boolean>(false);
  const [gameDayStatusInfo, setGameDayStatusInfo] =
    useState<GameDayStatusInfoProps>();
  const [statusSelected, setStatusSelected] = useState<boolean>(false);
  const [updateStatus, setUpdateStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [gameInvitationsInfo, setGameInvitationsInfo] =
    useState<GameInvitationsTypeProps>();

  useEffect(() => {
    if (gameInvitations) {
      setGameInvitationsInfo(gameInvitations);
    }
  }, [gameInvitations]);

  const _handleGameInvitations = useCallback(
    (game_id: string, game_day_id: string) => {
      setLoading(true);
      dispatch(
        pickupGameInvitations({
          gameDayId: game_day_id,
          gameId: game_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGameInvitationsData(res.payload as GameInvitationsTypeProps);
          }
        })
        .finally(() => setLoading(false));
    },
    [dispatch],
  );

  useEffect(() => {
    if (gameId && gameDayId) {
      _handleGameInvitations(gameId, gameDayId);
    }
  }, [gameId, gameDayId]);

  const filterPlayerStatus = (status: string) => {
    if (gameInvitationsInfo) {
      return Object.entries(gameInvitationsInfo?.response?.player_status)
        .filter(([key]) => key === status) // Keep only the matching key
        .reduce((acc, [key, value]) => ({ ...acc, ...value }), {});
    }
  };

  const filteredStatus: FilterListTypeProps = filterPlayerStatus(
    statusInfo.status,
  );

  const updateStatusTitle =
    gameDayStatusInfo?.userStatus === BracketBuilderEnum.PLAYING ||
    gameDayStatusInfo?.userStatus === BracketBuilderEnum.WAITING
      ? 'Buttons.NOT_PLAYING'
      : gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
          !gameDayStatusInfo.isWaiting
        ? 'Buttons.PLAYING'
        : gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
            gameDayStatusInfo.isWaiting
          ? 'Buttons.WAITING_LIST'
          : 'Buttons.WAITING_LIST';

  useEffect(() => {
    if (statusSelected) {
      if (
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.PLAYING ||
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.WAITING
      ) {
        setUpdateStatus(updateStatusApiEnum.not_paying);
      } else if (
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
        gameDayStatusInfo.isWaiting
      ) {
        setUpdateStatus(updateStatusApiEnum.waitlisted);
      } else if (
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
        !gameDayStatusInfo.isWaiting
      ) {
        setUpdateStatus(updateStatusApiEnum.playing);
      } else {
        setUpdateStatus(updateStatusApiEnum.waitlisted);
      }
    } else {
      setUpdateStatus('');
    }
  }, [statusSelected, gameDayStatusInfo]);

  const _handleUpdateGameDayStatus = useCallback(() => {
    if (gameDayStatusInfo?.gameDayId && gameDayStatusInfo.playerId) {
      setIsLoading(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: gameDayStatusInfo?.gameDayId,
          status: updateStatus,
          player_id: gameDayStatusInfo?.playerId,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handleGameInvitations(gameId, gameDayStatusInfo?.gameDayId);
          }
        })
        .finally(() => {
          setIsLoading(false);
          setStatusSelected(false);
          setShowStatusUpdateModal(false);
        });
    }
  }, [
    dispatch,
    updateStatus,
    gameDayStatusInfo?.gameDayId,
    gameDayStatusInfo?.playerId,
    gameId,
  ]);

  const renderItem = ({ item, index }: RenderItemPropsTypes) => {
    const profileImage = item?.profile_image
      ? { uri: item?.profile_image }
      : CHAT_USER_DEFAULT_PIC;

    return (
      <TouchableOpacity
        onPress={() => {
          if (item?.viewable) {
            navigate(USER_PROFILE, {
              userId: item.uuid,
            });
          } else {
            ShowGlobalToast(
              'Alert.profileAccessDenied',
              ToastEnumType.error,
              Durations.Low,
              ToastEnumType.modal,
            );
          }
        }}
        activeOpacity={Opacity.opacity8}>
        <View style={playerListStyles.renderItemWrapper}>
          <View style={playerListStyles.playerImageWrapper}>
            <Image
              style={playerListStyles.profileImageStyle}
              source={profileImage}
            />
          </View>
          <View style={playerListStyles.playerNameTextWrapper}>
            <Text
              content={item?.first_name + ' ' + item?.last_name}
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              lineHeight={Spacing.large3}
              style={playerListStyles.playerNameTextStyle}
            />
            {item.status !== BracketBuilderEnum.PENDING &&
              !hideStatusButton &&
              (userData?.uuid.toLowerCase() === item?.uuid?.toLowerCase() ||
                isOrganizer) && (
                <Button
                  role={ButtonRole.transparentContainerActiveGreen}
                  width={Percentages.percent30}
                  title="Buttons.UPDATE"
                  onPress={() => {
                    _handleOnPressUpdate(item?.status, item?.uuid);
                  }}
                  color={Color.white}
                  titleStyle={playerListStyles.updateButtonTitleStyle}
                  style={playerListStyles.updateButtonStyle}
                  activeOpacity={Opacity.opacity9}
                />
              )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const _handleOnPressUpdate = (userStatus: string, playerId: string) => {
    setShowStatusUpdateModal(true);
    setGameDayStatusInfo({
      gameDayId: gameDayId,
      gameDayStartDate: gameDayDate,
      gameId: gameId,
      userStatus: userStatus,
      isWaiting: gameInvitationsInfo?.response?.is_waiting,
      playerId: playerId,
    });
  };

  const listEmptyComponent = () => {
    return (
      <View style={playerListStyles.listEmptyContainer}>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.workSansMedium}
          lineHeight={Spacing.large3}
          additionalText={startCase(statusInfo.status)}
          color={Color.aquaMarine1}
          content="Labels.brackets.noPlayersMarked"
        />
      </View>
    );
  };
  const deviceTimezone = moment.tz.guess();

  return (
    <CommonSafeAreaView>
      <View style={playerListStyles.headerContainerStyle}>
        <View style={globalStyles.flex1}>
          <Text
            content={`${startCase(statusInfo?.status)} (${filteredStatus?.count})`}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            lineHeight={Spacing.large3}
            style={playerListStyles.statusTextStyle}
          />
          <Text
            content={moment(gameDayDate).format(DateFormat.dddd_MMM_DD)}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.interRegular}
            lineHeight={Spacing.large3}
          />
        </View>
        <TouchableOpacity
          onPress={goBack}
          activeOpacity={Opacity.opacity9}
          style={playerListStyles.crossIconStyles}>
          <View style={playerListStyles.closeIconBG}>
            <CrossIcon color={Color.black} />
          </View>
        </TouchableOpacity>
      </View>
      <View style={playerListStyles.container}>
        {loading ? (
          <View style={playerListStyles.indicatorContainer}>
            <ActivityIndicator size={LoaderSize.Large} color={Color.white} />
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            renderItem={renderItem}
            ListEmptyComponent={listEmptyComponent}
            data={filteredStatus?.list}
          />
        )}
      </View>
      <StatusUpdateSheet
        visible={showStatusUpdateModal}
        onPressClose={() => {
          setShowStatusUpdateModal(false);
          setStatusSelected(false);
        }}
        statusButtonTitle={updateStatusTitle}
        onClose={() => {
          setShowStatusUpdateModal(false);
          setStatusSelected(false);
        }}
        onPressCancelButton={() => {
          setShowStatusUpdateModal(false);
          setStatusSelected(false);
        }}
        statusSelected={statusSelected}
        onPressSaveButton={() => _handleUpdateGameDayStatus()}
        onPressStatusButton={() => setStatusSelected(!statusSelected)}
        isLoading={isLoading}
        gameDayDate={moment(gameDayStatusInfo?.gameDayStartDate)
          .tz(deviceTimezone)
          .format(`${DateFormat.dddd_MMM_DD}, ${DateFormat.H_MM_A_Z}`)}
        currentStatus={gameDayStatusInfo?.userStatus ?? ''}
      />
    </CommonSafeAreaView>
  );
};

export default PlayerList;
