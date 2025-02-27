import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  CountString,
  FontSizes,
  Length,
} from '@constants/common';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import {
  bracketBuilderStyles,
  editableScoreCardStyles,
} from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from './styles';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  NestableScrollContainer,
  NestableDraggableFlatList,
  RenderItemParams,
} from 'react-native-draggable-flatlist';
import { poolsDummyCourtList } from '../../../data/DummyDataList';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import { BracketPoolsParams } from '@screens/BracketBuilder/types';
import CourtPlayerListView from '@screens/BracketBuilder/components/CourtPlayerListView';
import { BracketBuilderEnum } from '@enums/ENUM';
import CustomeDropDown from '@components/CustomeDropDown';
import { useGetOptimalGroup } from '@redux/hooks/useGetOptimalGroup';
import { optimalModifyGroupsType } from '../../../types/common';
import { useCreatePoolGameDay } from '@redux/hooks/useCreatePoolGameDay';
import { useGetPoolGameDay } from '@redux/hooks/useGetPoolGameDay';
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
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

type ListItem = PoolHeaderItem | PoolPlayerItem;

const BracketPools = ({}) => {
  const { t } = useTranslation();

  const route = useRoute<RouteProp<{ params: BracketPoolsParams }, 'params'>>();
  const { gameDayId } = route.params;

  const [checkLockSwitch, setCheckLockSwitch] = useState(false);
  const [userData, setUserData] = useState<PoolPlayerType[]>();
  const [defaultUserData, setDefaultUserData] = useState<PoolPlayerType[]>();
  const [poolsListOrder, setPoolsListOrder] = useState<PoolsListOrderType[]>(
    [],
  );
  const [poolsSizesList, setPoolsSizesList] = useState<
    optimalModifyGroupsType[]
  >([]);
  const [selectedPoolsValue, setSelectedPoolsValue] = useState<string>('');
  const [selectedCourtPoolsValue, setSelectedCourtPoolsValue] =
    useState<number>(CountInt.count1);
  const [poolConfig, setPoolConfig] = useState<string>('');
  const [allScoreFormat, setAllScoreFormat] = useState<ScoreFormatOption[]>([]);
  const [selectedScoreFormat, setSelectedScoreFormat] = useState<
    number | string
  >('');
  // STEP:1 for store value in dropdown
  const { error, pickupOptimalGroupData, GetOptimalGroupData } =
    useGetOptimalGroup();

  // STEP:2 Lock Opt in/Out API
  const { optInGameDay } = useOptInGameDay();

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
  const { optOutResponse, optOutPlayer } = useOptOutPlayerPool();

  // STEP:6 Save group pool setting API
  const { savePoolSetting } = useSavePoolSetting();

  // STEP:1
  useEffect(() => {
    //TODO : game day UUID is static for now
    GetOptimalGroupData(
      '3e175c2d-de2e-4590-a59d-d610e64e1ffc',
      selectedCourtPoolsValue,
    );
  }, []);

  // Get score format list
  useEffect(() => {
    getScoreFormatsList();
  }, []);

  // After get score format list need to show in dropdown
  useEffect(() => {
    if (scoreFormat.length > Length.length0) {
      const transformedScoreFormats = scoreFormat.map(
        ({ title, score_format_id }) => ({
          label: title,
          value: parseInt(score_format_id),
        }),
      );
      setAllScoreFormat(transformedScoreFormats);
    }
  }, [scoreFormat]);

  // STEP:2
  const onCheckLockSwitch = (isEnabled: boolean) => {
    //TODO : game day UUID is static for now
    optInGameDay('3e175c2d-de2e-4590-a59d-d610e64e1ffc', isEnabled);
    setCheckLockSwitch(isEnabled);
  };

  // STEP:3
  useEffect(() => {
    if (poolConfig) {
      //TODO : game day UUID is static for now
      const data = {
        pool_config: poolConfig,
        game_day_id: '3e175c2d-de2e-4590-a59d-d610e64e1ffc',
      };
      CreatePoolGameDay(data);
    }
  }, [poolConfig]);

  // STEP:4
  useEffect(() => {
    if (poolGameDayData) {
      //TODO : game day UUID is static for now
      GetPoolGameDay('3e175c2d-de2e-4590-a59d-d610e64e1ffc');
    }
  }, [poolGameDayData]);

  useEffect(() => {
    if (optOutResponse) {
      //TODO : game day UUID is static for now
      GetPoolGameDay('3e175c2d-de2e-4590-a59d-d610e64e1ffc');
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
    }
  }, [pickupOptimalGroupData]);

  // When Pool Data fetch from API. Then need to modify data for show in UI
  useEffect(() => {
    if (allPoolGameDayData) {
      const newPoolsListOrder = allPoolGameDayData?.data.map(pool => ({
        poolId: pool.uuid,
        title: pool.title,
        scoreFormatId: pool.score_format_id,
      }));

      setPoolsListOrder(newPoolsListOrder);
      const apiUserData = allPoolGameDayData?.data.flatMap(pool =>
        pool?.system_teams?.system_teams?.map(team => ({
          id: team.player_one_uuid,
          name: team.player_one_first_name,
          firstName: team.player_one_first_name,
          lastName: team.player_one_last_name,
          profile_image: team.player_one_profile_image,
          pool: pool.title,
          poolId: pool.uuid,
          teamId: team.uuid,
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
      if (playersInCourt.length > 0) {
        result.push(
          ...playersInCourt.map(player => ({
            ...player,
            type: BracketBuilderEnum.PLAYER,
          })),
        );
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

    if (item.type === BracketBuilderEnum.HEADER) {
      return (
        <>
          <View style={styles.rowSpaceBetween}>
            <Text style={styles.courtNameText} content={item.pool} />
            <Text
              style={styles.totalPlayersText}
              content={`${playersCount} ${t('Labels.scramble.playersLable')}`}
            />
          </View>
          {item?.scoreFormatId ? (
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
      />
    );
  };

  const optOutPress = (item: OptOutBodyDataType) => {
    const data = {
      user_id: item.id,
      pool_id: item.poolId,
      team_id: item.teamId,
      game_day_id: '3e175c2d-de2e-4590-a59d-d610e64e1ffc',
    };
    optOutPlayer(data);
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
    newArray: PoolPlayerType[],
  ) => {
    return newArray
      .map(newPlayer => {
        const oldPlayer = oldArray.find(p => p.id === newPlayer.id);
        if (oldPlayer && oldPlayer.poolId !== newPlayer.poolId) {
          return {
            old_pool_id: oldPlayer.poolId,
            new_pool_id: newPlayer.poolId,
            team_id: newPlayer.teamId,
          };
        }
        return null;
      })
      .filter(Boolean);
  };

  const saveSettings = () => {
    const formattedData = poolsListOrder.map(pool => ({
      uuid: pool.poolId, // pool id
      score_format_id: pool.scoreFormatId,
      pickup_games_game_day_uuid: '3e175c2d-de2e-4590-a59d-d610e64e1ffc',
    }));

    const data = {
      score_update_list: formattedData,
      switch_player_list: findPoolSwitches(defaultUserData, userData),
    };

    savePoolSetting(data);
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <ActivityIndicatorComponent visible={loading || getDataLoading} />
      <View style={styles.container}>
        <View style={[styles.toggleContainer, styles.marginTopLarge]}>
          <Text style={styles.normalText} content={'Labels.brackets.lockOtp'} />
          <ToggleSwitch onChangeToggle={onCheckLockSwitch} />
        </View>
        {!checkLockSwitch ? (
          <View style={styles.lockOptView}>
            <Text
              style={styles.lockOptText}
              content={'Labels.brackets.lockOptPoolsText'}
            />
          </View>
        ) : (
          <>
            <View style={globalStyles.flex1}>
              <View style={styles.playerSelectionRowView}>
                <CustomeDropDown
                  value={selectedCourtPoolsValue}
                  setValue={val => setSelectedCourtPoolsValue(val)}
                  data={poolsDummyCourtList}
                  dropDownStyle={styles.bestOfPickerButton}
                  selectedTextStyle={
                    editableScoreCardStyles.selectedRoundOptionText
                  }
                  placeholderStyle={{ fontSize: FontSizes.fontMedium1 }}
                  containerStyle={editableScoreCardStyles.pickerListContainer}
                  itemContainer={editableScoreCardStyles.listItemContainer}
                />
                <Text
                  style={styles.courtNumberText}
                  content={'Labels.brackets.playersNumber'}
                />
              </View>
              <View style={styles.playerSelectionRowView}>
                <CustomeDropDown
                  value={selectedPoolsValue}
                  setValue={val => handleSelectedPoolValueChange(val)}
                  data={poolsSizesList}
                  dropDownStyle={styles.bestOfPickerButton}
                  selectedTextStyle={
                    editableScoreCardStyles.selectedRoundOptionText
                  }
                  placeholderStyle={{ fontSize: FontSizes.fontMedium1 }}
                  containerStyle={editableScoreCardStyles.pickerListContainer}
                  itemContainer={editableScoreCardStyles.listItemContainer}
                />

                <Text
                  style={styles.courtNumberText}
                  content={`${CountString.count0} ${t('Labels.contacts.matches')}`}
                />
              </View>

              {/* TODO: teamData is for team view */}
              <NestableScrollContainer showsVerticalScrollIndicator={false}>
                {allPoolGameDayData ? (
                  <>
                    <NestableDraggableFlatList
                      data={dataWithHeaders}
                      keyExtractor={item => item.id}
                      renderItem={renderItem}
                      onDragEnd={handleDragEnd}
                    />
                    <Button
                      onPress={() => saveSettings()}
                      color={Color.chineseBlack}
                      title={'Buttons.SAVE_GROUP_SETTING'}
                      role={ButtonRole.primary}
                      style={styles.buttonContainer}
                    />
                  </>
                ) : null}
              </NestableScrollContainer>
            </View>
          </>
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default BracketPools;
