import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  Fonts,
  FontSizes,
  Length,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { createEditableScoreCardStyles } from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { createBracketPoolStyles } from './styles';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  NestableScrollContainer,
  NestableDraggableFlatList,
  RenderItemParams,
} from 'react-native-draggable-flatlist';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import { BracketPoolsParams } from '@screens/BracketBuilder/types';
import CourtPlayerListView from '@screens/BracketBuilder/components/CourtPlayerListView';
import { BracketBuilderEnum, PickupGameStatusType } from '@enums/ENUM';
import CustomeDropDown from '@components/CustomeDropDown';
import useGetOptimalGroup from '@redux/hooks/useGetOptimalGroup';
import { optimalModifyGroupsType } from '../../../types/common';
import { useCreatePoolGameDay } from '@redux/hooks/useCreatePoolGameDay';
import { useGetPoolGameDay } from '@redux/hooks/useGetPoolGameDay';
import { useFocusEffect } from '@react-navigation/native';
import useOptInGameDay from '@redux/hooks/useOptInGameDay';
import useOptOutPlayerPool from '@redux/hooks/useOptOutPlayerPool';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { ScoreFormatOption } from '../Scramble/BasicInfo/types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  OptOutBodyDataType,
  PoolHeaderItem,
  PoolPlayerItem,
  PoolPlayerType,
  PoolsListOrderType,
} from './types';
import useSavePoolSetting from '@redux/hooks/useSavePoolSetting';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import { ShowGlobalToast } from '@utils/toastProvider';
import { canRemovePlayer } from '@utils/commonUtils';
import CommonAlertModal from '@components/CommonAlertModal';
import { useTheme } from '@styles/theme/ThemeProvider';

type ListItem = PoolHeaderItem | PoolPlayerItem;

const BracketPools = ({
  gameId,
  gameDayId,
  gameFormatId,
  setGameDayData,
  gameFormatTypeId,
}: BracketPoolsParams) => {
  const { t } = useTranslation();

  const [userData, setUserData] = useState<PoolPlayerType[]>();
  const [defaultUserData, setDefaultUserData] = useState<PoolPlayerType[]>();
  const [poolsListOrder, setPoolsListOrder] = useState<PoolsListOrderType[]>(
    [],
  );
  const [poolsSizesList, setPoolsSizesList] = useState<
    optimalModifyGroupsType[]
  >([]);
  const [poolsCourtList, setPoolsCourtList] = useState([]);
  const [selectedPoolsValue, setSelectedPoolsValue] = useState<string>('');
  const [selectedCourtPoolsValue, setSelectedCourtPoolsValue] =
    useState<number>();
  const [poolConfig, setPoolConfig] = useState<string>('');
  const [allScoreFormat, setAllScoreFormat] = useState<ScoreFormatOption[]>([]);
  const [selectedScoreFormat, setSelectedScoreFormat] = useState<
    number | string
  >('');
  const [showOptOutWarning, setShowOptOutWarning] = useState<boolean>(false);
  const [optOutPlayerInfo, setOptOutPlayerInfo] =
    useState<OptOutBodyDataType | null>(null);
  const { theme } = useTheme();
  const editableScoreCardStyles = createEditableScoreCardStyles(theme);
  const styles = createBracketPoolStyles(theme);

  // STEP:1 get game status
  const { getGameDayDetails, gameDayData, gameDayLoading } =
    usePickupGameDayDetail();

  // STEP:2 for store value in dropdown
  const { pickupOptimalGroupData, GetOptimalGroupData } = useGetOptimalGroup();

  // STEP:2 Lock Opt in/Out API
  const {
    optInGameDayResponse,
    optInGameDay,
    setCheckLockSwitch,
    checkLockSwitch,
  } = useOptInGameDay();

  // STEP:3 After select value from dropdown create pool
  const {
    loading,
    poolGameDayData,
    CreatePoolGameDay,
    ResetCreatePoolGameDay,
  } = useCreatePoolGameDay();

  // STEP:4 After create pool call get pool game data and show in UI
  const {
    getDataLoading,
    allPoolGameDayData,
    GetPoolGameDay,
    resetPoolGameDay,
  } = useGetPoolGameDay();

  // STEP:5 After get pool game data show score format
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();

  // STEP:5 Remove player API
  const { optOutResponse, setOptOutResponse, optOutPlayer } =
    useOptOutPlayerPool();

  // STEP:6 Save group pool setting API
  const { savePoolSetting, saveSettingLoading } = useSavePoolSetting();

  // STEP 1 : Check Game Status
  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
    }, [gameId, gameDayId, optInGameDayResponse]),
  );

  useEffect(() => {
    if (!gameDayData || !gameDayData?.Status) return;
    if (gameDayData?.Status === PickupGameStatusType.GameDefault) {
      setCheckLockSwitch(false);
    } else {
      setCheckLockSwitch(true);
    }
  }, [gameDayData]);

  useEffect(() => {
    if (!gameDayData || !gameDayData?.Status) return;
    if (
      gameDayData?.Status === PickupGameStatusType.GameDefault ||
      gameDayData?.Status === PickupGameStatusType.OptIn ||
      gameDayData?.Status === PickupGameStatusType.PoolsCreated
    ) {
      setGameDayData && setGameDayData(gameDayData);
    }
  }, [gameDayData]);

  // STEP: 2
  useEffect(() => {
    if (checkLockSwitch) {
      GetOptimalGroupData(
        gameDayId,
        selectedCourtPoolsValue,
        gameFormatId == CountInt.count1 ? true : false,
      );
    }
  }, [checkLockSwitch]);

  // Get score format list
  useEffect(() => {
    getScoreFormatsList();
  }, []);

  // After get score format list need to show in dropdown
  useEffect(() => {
    if (scoreFormat?.length > Length.length0) {
      const transformedScoreFormats = scoreFormat?.map(
        ({ shorthand, score_format_id }) => ({
          label: shorthand,
          value: parseInt(score_format_id),
        }),
      );
      setAllScoreFormat(transformedScoreFormats);
    }
  }, [scoreFormat]);

  // STEP:2
  const onCheckLockSwitch = (isEnabled: boolean) => {
    optInGameDay(gameDayId, isEnabled);
  };

  // STEP:3
  useEffect(() => {
    if (poolConfig) {
      const data = {
        pool_config: poolConfig,
        game_day_id: gameDayId,
        pool_max_court: selectedCourtPoolsValue,
        pool_size: selectedPoolsValue,
      };
      CreatePoolGameDay(data);
    }
  }, [poolConfig]);

  // STEP:4
  useEffect(() => {
    if (poolGameDayData) {
      GetPoolGameDay(gameDayId);
    }
  }, [poolGameDayData]);

  useEffect(() => {
    if (
      gameDayData?.Status &&
      gameDayData?.Status !== PickupGameStatusType.MatchStarted &&
      gameDayData?.Status !== PickupGameStatusType.GameDefault
    ) {
      GetPoolGameDay(gameDayId);
    }
  }, [gameDayData]);

  useEffect(() => {
    if (optOutResponse) {
      GetPoolGameDay(gameDayId);
      setPoolsSizesList([]);
      setPoolsCourtList([]);
      setSelectedCourtPoolsValue();
      setSelectedPoolsValue('');
      GetOptimalGroupData(
        gameDayId,
        selectedCourtPoolsValue,
        gameFormatId == CountInt.count1 ? true : false,
      );
      getGameDayDetails(gameId, gameDayId);
      setOptOutResponse(false);
    }
  }, [optOutResponse]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetPoolGameDay(), ResetCreatePoolGameDay();
      };
    }, []),
  );

  // After fetch pool size then modify data and show in dropdown
  useEffect(() => {
    if (pickupOptimalGroupData) {
      const tempPoolsSizesList = pickupOptimalGroupData?.optimal_groups?.map(
        group => ({
          label: group?.display_text,
          value: group?.display_text,
          group_size_x: group?.group_size_x,
          group_size_y: group?.group_size_y,
          groups_x: group?.groups_x,
          groups_y: group?.groups_y,
          max_courts: group?.max_courts,
        }),
      );
      setPoolsSizesList(tempPoolsSizesList);

      const transformedCourts =
        pickupOptimalGroupData?.courts?.map(court => ({
          label: court + t('Labels.brackets.court'),
          value:
            court == BracketBuilderEnum.ANY
              ? CountInt.countMinus1
              : parseInt(court),
        })) || [];

      setPoolsCourtList(transformedCourts);
      if (gameDayData?.PoolSize) {
        setSelectedPoolsValue(gameDayData?.PoolSize);
        setSelectedCourtPoolsValue(gameDayData?.PoolMaxCourt);
      } else {
        if (checkLockSwitch) {
          if (pickupOptimalGroupData?.courts.length === CountInt.count1) {
            selectAnyCourt(parseInt(pickupOptimalGroupData?.courts[0]));
          } else {
            selectAnyCourt(parseInt(transformedCourts[0].value));
          }
        }
      }
    }
  }, [pickupOptimalGroupData, gameDayData?.PoolSize]);

  const selectAnyCourt = (val: number) => {
    setSelectedCourtPoolsValue(val);
    if (!pickupOptimalGroupData) return;
    if (val === CountInt.countMinus1) {
      const tempFilteredPools = pickupOptimalGroupData.optimal_groups.map(
        group => ({
          label: group?.display_text,
          value: group?.display_text,
          group_size_x: group?.group_size_x,
          group_size_y: group?.group_size_y,
          groups_x: group?.groups_x,
          groups_y: group?.groups_y,
          max_courts: group?.max_courts,
        }),
      );
      setPoolsSizesList(tempFilteredPools);
      setSelectedPoolsValue(
        pickupOptimalGroupData.optimal_groups[0].display_text,
      );
      const selectedPool = tempFilteredPools.find(
        pool =>
          pool.value ===
          pickupOptimalGroupData.optimal_groups[0].display_text,
      );
      if (selectedPool && checkLockSwitch) {
        const poolConfig = `${selectedPool.groups_x},${selectedPool.groups_y},${selectedPool.group_size_x},${selectedPool.group_size_y}`;
        setPoolConfig(poolConfig);
      }
    } else {
      const filteredPools = pickupOptimalGroupData.optimal_groups.filter(
        group => String(group.max_courts) === String(val),
      );
      const tempFilteredPools = filteredPools.map(group => ({
        label: group?.display_text,
        value: group?.display_text,
        group_size_x: group?.group_size_x,
        group_size_y: group?.group_size_y,
        groups_x: group?.groups_x,
        groups_y: group?.groups_y,
        max_courts: group?.max_courts,
      }));
      setPoolsSizesList(tempFilteredPools);

      if (filteredPools.length === CountInt.count1) {
        setSelectedPoolsValue(filteredPools[0].display_text);
        const selectedPool = tempFilteredPools.find(
          pool => pool.value === filteredPools[0].display_text,
        );
        if (selectedPool) {
          const poolConfig = `${selectedPool.groups_x},${selectedPool.groups_y},${selectedPool.group_size_x},${selectedPool.group_size_y}`;
          setPoolConfig(poolConfig);
        }
      }
    }
  };

  // When Pool Data fetch from API. Then need to modify data for show in UI
  useEffect(() => {
    if (allPoolGameDayData) {
      const newPoolsListOrder = allPoolGameDayData?.data?.map(pool => ({
        poolId: pool.uuid,
        title: pool.title,
        scoreFormatId: pool.score_format_id,
      }));

      setPoolsListOrder(newPoolsListOrder);
      const apiUserData = allPoolGameDayData?.data?.flatMap(pool =>
        pool?.system_teams?.system_teams?.map(team => ({
          id: team.player_one_uuid,
          name: team.player_one_first_name,
          firstName: team.player_one_first_name,
          lastName: team.player_one_last_name,
          profile_image: team.player_one_profile_image,
          pool: pool.title,
          poolId: pool.uuid,
          teamId: team.uuid,
          formatId: pool.format_id,
          players: [
            { first_name: team.player_one_first_name, last_name: team.player_one_last_name, profile_image: team.player_one_profile_image },
            { first_name: team.player_two_first_name, last_name: team.player_two_last_name, profile_image: team.player_two_profile_image },
          ]
        })),
      );
      setDefaultUserData(apiUserData);
      setUserData(apiUserData);
    }
  }, [allPoolGameDayData]);

  const handleSelectedPoolValueChange = (selectedValue: string) => {
    setSelectedPoolsValue(selectedValue);
    const selectedPool = poolsSizesList.find(
      pool => pool.value === selectedValue,
    );

    if (selectedPool) {
      const poolConfig = `${selectedPool.groups_x},${selectedPool.groups_y},${selectedPool.group_size_x},${selectedPool.group_size_y}`;
      setPoolConfig(poolConfig);
    }
  };

  // MODIFIED: Use playerNumbers from state rather than calculating numbers on the fly
  const prepareDataWithHeaders = (): ListItem[] => {
    const result: ListItem[] = [];
    poolsListOrder.forEach(poolObj => {
      const { title, scoreFormatId, poolId } = poolObj;
      result.push({
        id: `${BracketBuilderEnum.HEADER}-${title}`,
        pool: title,
        type: BracketBuilderEnum.HEADER,
        scoreFormatId: scoreFormatId,
        poolId: poolId,
      });
      const playersInCourt = userData?.filter(player => player.pool === title);
      if (playersInCourt?.length > 0) {
        playersInCourt.forEach((player, index) => {
          result.push({
            ...player,
            type: BracketBuilderEnum.PLAYER,
            number: playersInCourt[0].number
              ? player.number
              : index + CountInt.count1,
          });
        });
      }
    });
    return result;
  };
  const dataWithHeaders = prepareDataWithHeaders();

  const onChangeScoreFormat = (poolTitle: string, value: string | number) => {
    setPoolsListOrder(prevPools =>
      prevPools.map(pool =>
        pool.title === poolTitle ? { ...pool, scoreFormatId: value } : pool,
      ),
    );
    // TODO : Update userData as well (if necessary)
    // setUserData(prevUserData =>
    //   prevUserData.map(user =>
    //     user.pool === poolTitle
    //       ? { ...user, scoreFormatId: value }
    //       : user,
    //   ),
    // );
  };

  const renderItem = ({ item, drag, isActive }: RenderItemParams<ListItem>) => {
    const playersCount = dataWithHeaders.filter(
      i => i.type === BracketBuilderEnum.PLAYER && i.pool === item.pool,
    ).length;

    const scoreFormatLabel = allScoreFormat.find(
      format => format.value === item?.scoreFormatId,
    )?.label;

    if (item.type === BracketBuilderEnum.HEADER) {
      return (
        <>
          <View style={styles.rowSpaceBetween}>
            <Text
              style={styles.courtNameText}
              lineHeight={Spacing.large3}
              content={item.pool}
            />
            <Text
              style={styles.totalPlayersText}
              content={`${playersCount} ${t('Labels.scramble.playersLable')}`}
            />
          </View>
          {gameDayData?.Status == PickupGameStatusType.MatchStarted ||
            gameDayData?.Status == PickupGameStatusType.GameComplete ? (
            <View style={styles.borderView} />
          ) : null}
          {item?.scoreFormatId ? (
            <>
              {gameDayData?.Status == PickupGameStatusType.MatchStarted ||
                gameDayData?.Status == PickupGameStatusType.GameComplete ? (
                <Text
                  style={[styles.courtNumberText, styles.scoreFormatLabel]}
                  content={scoreFormatLabel}
                />
              ) : (
                <CustomeDropDown
                  data={allScoreFormat}
                  value={item?.scoreFormatId}
                  setValue={setSelectedScoreFormat}
                  onChange={val => onChangeScoreFormat(item.pool, val.value)}
                  placeholderStyle={{ fontSize: FontSizes.fontMedium1 }}
                  dropDownStyle={[
                    styles.bestOfPickerButton,
                    styles.poolPlayerSelectionButonView,
                  ]}
                  selectedTextStyle={
                    editableScoreCardStyles.selectedRoundOptionText
                  }
                  containerStyle={editableScoreCardStyles.pickerListContainer}
                  itemContainer={editableScoreCardStyles.listItemContainer}
                />
              )}
            </>
          ) : null}
        </>
      );
    }
    return (
      <CourtPlayerListView
        item={item}
        drag={drag}
        isActive={isActive}
        optOutUser={() => optOutPress(item)}
        hideDragOption={
          gameDayData?.Status == PickupGameStatusType.MatchStarted ||
          gameDayData?.Status == PickupGameStatusType.GameComplete
        }
        hideOptOutOption={
          gameDayData?.Status == PickupGameStatusType.GameComplete ||
          gameDayData?.Status == PickupGameStatusType.MatchStarted ||
          !canRemovePlayer(gameFormatTypeId, item, userData)
        }
      />
    );
  };

  const optOutPress = (item: OptOutBodyDataType) => {
    setShowOptOutWarning(true);
    setOptOutPlayerInfo(item);
  };

  const handleDragEnd = ({ data }: { data: ListItem[] }) => {
    const updatedPlayers: PoolPlayerType[] = [];
    let currentCourt: string | null = null;
    let currentPoolId: string | null = null;
    let isValidDrag = true;
    data.forEach(item => {
      if (item.type === BracketBuilderEnum.HEADER) {
        currentCourt = item.pool;
        currentPoolId = item.poolId || null;
      } else if (item.type === BracketBuilderEnum.PLAYER) {
        if (currentCourt) {
          updatedPlayers.push({
            ...item,
            pool: currentCourt,
            poolId: currentPoolId,
          });
        } else {
          isValidDrag = false;
        }
      }
    });
    if (!isValidDrag) {
      setUserData([...userData]);
    } else {
      setUserData(updatedPlayers);
    }
  };

  const findPoolSwitches = (
    oldArray: PoolPlayerType[],
    newArray: any
  ) => {
    // take players array from newArray
    const players: PoolPlayerType[] = newArray;

    // group players by poolId
    const poolMap: Record<string, string[]> = {};

    players.forEach(player => {
      if (!poolMap[player.poolId]) {
        poolMap[player.poolId] = [];
      }
      poolMap[player.poolId].push(player.teamId);
    });

    // convert to API format
    return Object.keys(poolMap).map(poolId => ({
      pool_uuid: poolId,
      team_uuids: poolMap[poolId],
    }));
  };

  const saveSettings = () => {
    // Logic for : Check how many players in each pools is required.
    const poolPlayerCounts: Record<string, number> = {};
    userData.forEach(player => {
      if (player.poolId) {
        const countToAdd =
          gameFormatTypeId === CountInt.count1
            ? player?.players?.length || 0
            : 1;

        poolPlayerCounts[player.poolId] =
          (poolPlayerCounts[player.poolId] || 0) + countToAdd;
      }
    });

    if (
      gameFormatTypeId === CountInt.count2 ||
      gameFormatTypeId === CountInt.count6
    ) {
      const invalidPools = Object.entries(poolPlayerCounts).filter(
        ([_, count]) => count < CountInt.count2,
      );
      if (invalidPools.length > Length.length0) {
        ShowGlobalToast(
          t('Labels.brackets.minimumTwoPlayerRequired'),
          ToastEnumType.error,
          Durations.Intermidiate,
          ToastEnumType.modal,
        );
        return;
      }
    } else {
      const invalidPools = Object.entries(poolPlayerCounts).filter(
        ([_, count]) => count < CountInt.count4,
      );
      if (invalidPools.length > Length.length0) {
        ShowGlobalToast(
          t('Labels.brackets.minimumFourPlayerRequired'),
          ToastEnumType.error,
          Durations.Intermidiate,
          ToastEnumType.modal,
        );
        return;
      }
    }

    // If minimum players is there in each pool then call save setting API
    const formattedData = poolsListOrder.map(pool => ({
      uuid: pool.poolId,
      score_format_id: pool.scoreFormatId,
      pickup_games_game_day_uuid: gameDayId,
    }));

    const data = {
      score_update_list: formattedData,
      build_pool_list: findPoolSwitches(defaultUserData, userData),
    };

    savePoolSetting(data, BracketBuilderEnum.POOLS, gameDayId);

    const cleanedUserData = userData.map(({ number, ...rest }) => rest);
    setUserData(cleanedUserData);
  };

  return (
    <View style={globalStyles.flex1}>
      {loading || getDataLoading || gameDayLoading || saveSettingLoading ? (
        <ActivityIndicatorComponent
          withModal={false}
          visible={
            loading || getDataLoading || gameDayLoading || saveSettingLoading
          }
          style={styles.indicatorBackground}
        />
      ) : (
        <View style={styles.container}>
          {gameDayData?.Status == PickupGameStatusType.MatchStarted ||
            gameDayData?.Status == PickupGameStatusType.GameComplete ||
            (gameFormatTypeId === CountInt.count2 ||
              gameFormatTypeId === CountInt.count6
              ? gameDayData?.player_count < CountInt.count2
              : gameDayData?.player_count < CountInt.count4) ? null : (
            <View style={[styles.toggleContainer, styles.marginTopMedium2]}>
              <Text
                style={styles.normalText}
                content={
                  checkLockSwitch
                    ? 'Labels.brackets.unlocakToStartOver'
                    : 'Labels.brackets.lockOtp'
                }
              />
              <ToggleSwitch
                isToggled={checkLockSwitch}
                onChangeToggle={onCheckLockSwitch}
              />
            </View>
          )}
          {!checkLockSwitch ? (
            <View style={styles.lockOptView}>
              {(
                gameFormatTypeId === CountInt.count2 ||
                  gameFormatTypeId === CountInt.count6
                  ? gameDayData?.player_count < CountInt.count2
                  : gameDayData?.player_count < CountInt.count4
              ) ? (
                <Text
                  lineHeight={Spacing.large1}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontMedium1}
                  content={t('Labels.brackets.minimumPlayersAdd', {
                    minimumPlayers:
                      gameFormatTypeId === CountInt.count2 ||
                        gameFormatTypeId === CountInt.count6
                        ? CountInt.count2
                        : CountInt.count4,
                    currentPlayerCount: gameDayData?.player_count,
                  })}
                />
              ) : (
                <Text
                  lineHeight={Spacing.large1}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontMedium1}
                  content={'Labels.brackets.lockOptPoolsText'}
                />
              )}
            </View>
          ) : (
            <>
              <View style={globalStyles.flex1}>
                <View style={styles.playerSelectionRowView}>
                  {gameDayData?.Status == PickupGameStatusType.MatchStarted ||
                    gameDayData?.Status == PickupGameStatusType.GameComplete ? (
                    <Text
                      style={styles.courtNumberText}
                      content={
                        gameDayData.PoolMaxCourt == CountInt.countMinus1
                          ? t('Labels.brackets.anyCourt')
                          : gameDayData.PoolMaxCourt +
                          t('Labels.brackets.court')
                      }
                    />
                  ) : (
                    <CustomeDropDown
                      value={selectedCourtPoolsValue}
                      setValue={val => selectAnyCourt(val)}
                      data={poolsCourtList}
                      dropDownStyle={styles.bestOfPickerButton}
                      placeholder={t('Labels.brackets.selectCourt')}
                      selectedTextStyle={
                        editableScoreCardStyles.selectedRoundOptionText
                      }
                      placeholderStyle={{ fontSize: FontSizes.fontMedium1 }}
                      containerStyle={
                        editableScoreCardStyles.pickerListContainer
                      }
                      itemContainer={editableScoreCardStyles.listItemContainer}
                    />
                  )}
                  <Text
                    style={styles.courtNumberText}
                    content={`${String(gameDayData?.player_count)} ${t('Labels.scramble.playersLable')}`}
                  />
                </View>
                <View style={styles.playerSelectionRowView}>
                  {gameDayData?.Status == PickupGameStatusType.MatchStarted ||
                    gameDayData?.Status == PickupGameStatusType.GameComplete ? (
                    <Text
                      style={[
                        styles.courtNumberText,
                        styles.poolSizeTextMargin,
                      ]}
                      content={gameDayData.PoolSize}
                    />
                  ) : (
                    <CustomeDropDown
                      value={selectedPoolsValue}
                      setValue={val => handleSelectedPoolValueChange(val)}
                      data={poolsSizesList}
                      disable={!selectedCourtPoolsValue}
                      dropDownStyle={styles.bestOfPickerButton}
                      selectedTextStyle={
                        editableScoreCardStyles.selectedRoundOptionText
                      }
                      placeholder={t('Labels.brackets.selectPoolSize')}
                      placeholderStyle={{ fontSize: FontSizes.fontMedium1 }}
                      containerStyle={
                        editableScoreCardStyles.pickerListContainer
                      }
                      itemContainer={editableScoreCardStyles.listItemContainer}
                    />
                  )}
                </View>

                <NestableScrollContainer showsVerticalScrollIndicator={false}>
                  {allPoolGameDayData?.data &&
                    allPoolGameDayData?.data?.length > Length.length0 ? (
                    <>
                      <NestableDraggableFlatList
                        data={dataWithHeaders}
                        keyExtractor={item => item.id}
                        renderItem={renderItem}
                        onDragEnd={handleDragEnd}
                      />
                      {gameDayData?.Status === PickupGameStatusType.OptIn ||
                        gameDayData?.Status ===
                        PickupGameStatusType.PoolsCreated ? (
                        <Button
                          onPress={() => saveSettings()}
                          color={Color.chineseBlack}
                          title={'Buttons.SAVE_POOL_SETTING'}
                          role={ButtonRole.primary}
                          style={styles.buttonContainer}
                        />
                      ) : null}
                    </>
                  ) : null}
                </NestableScrollContainer>
              </View>
            </>
          )}
        </View>
      )}
      <CommonAlertModal
        isSheetVisible={showOptOutWarning}
        setSheetVisible={setShowOptOutWarning}
        content={gameFormatTypeId == CountInt.count1 ? "Alert.optOutTeam" : "Alert.areYouSureToOptOut"}
        filledButtonTitle="Buttons.CONTINUE"
        transparentButtonTitle="Buttons.CANCEL"
        showBlurBackground={true}
        isCloseButton={gameFormatTypeId == CountInt.count1}
        contentStyle={[gameFormatTypeId == CountInt.count1 ? styles.contentTextStyle : null]}
        onPressFilledButton={() => {
          setShowOptOutWarning(false);
          setTimeout(() => {
            if (optOutPlayerInfo && gameDayId) {
              const data = {
                user_id: optOutPlayerInfo?.id,
                pool_id: optOutPlayerInfo?.poolId,
                team_id: optOutPlayerInfo?.teamId,
                game_day_id: gameDayId,
              };
              optOutPlayer(data);
            }
          }, Timeout.timeout150);
        }}
        onPressTransparentButton={() => {
          setShowOptOutWarning(false);
          setOptOutPlayerInfo(null);
        }}
      >
        {gameFormatTypeId == CountInt.count1 ?
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansRegular}
            content="Alert.areYouSureToOptOutTeamCourt"
            lineHeight={Spacing.large3}
            style={styles.marginTopMedium2}
          /> : null}
      </CommonAlertModal>
    </View>
  );
};

export default BracketPools;
