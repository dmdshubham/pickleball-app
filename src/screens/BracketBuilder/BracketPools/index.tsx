import React, { useState } from 'react';
import { View } from 'react-native';
import { ButtonRole, Color, CountInt, CountString } from '@constants/common';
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
import {
  dummyPoolsOrder,
  pollsDummyTeamsData,
  poolsCourtList,
  poolsDummyUserData,
  poolsDumyList,
} from '../../../data/DummyDataList';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import {
  CourtTeamType,
  PoolHeaderItem,
  PoolPlayerItem,
  PoolPlayerType,
} from '@screens/BracketBuilder/types';
import CourtPlayerListView from '@screens/BracketBuilder/components/CourtPlayerListView';
import { BracketBuilderEnum } from '@enums/ENUM';
import CustomeDropDown from '@components/CustomeDropDown';

type ListItem = PoolHeaderItem | PoolPlayerItem;

const BracketPools = ({}) => {
  const { t } = useTranslation();
  const [checkLockSwitch, setCheckLockSwitch] = useState(false);
  const [teamData, setTeamData] =
    useState<CourtTeamType[]>(pollsDummyTeamsData);
  const [userData, setUserData] =
    useState<PoolPlayerType[]>(poolsDummyUserData);
  const [optionValue, setOptionValue] = useState<string | number>(
    CountInt.count1,
  );
  const [totalRounds, setTotalRounds] = useState<number | string | undefined>(
    CountInt.count1,
  );

  const onCheckLockSwitch = (isEnabled: boolean) => {
    setCheckLockSwitch(isEnabled);
  };

  const prepareDataWithHeaders = (): ListItem[] => {
    const result: ListItem[] = [];
    dummyPoolsOrder.forEach(pool => {
      result.push({
        id: `${BracketBuilderEnum.HEADER}-${pool}`,
        pool,
        type: BracketBuilderEnum.HEADER,
      });
      const playersInCourt = userData.filter(player => player.pool === pool);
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

  const renderItem = ({ item, drag, isActive }: RenderItemParams<ListItem>) => {
    if (item.type === BracketBuilderEnum.HEADER) {
      return (
        <>
          <View style={styles.rowSpaceBetween}>
            <Text style={styles.courtNameText} content={item.pool} />
            <Text
              style={styles.totalPlayersText}
              content={`${CountString.count4} ${t('Labels.scramble.playersLable')}`}
            />
          </View>
          <CustomeDropDown
            value={optionValue}
            onChange={val => {
              setTotalRounds(val?.totalRounds);
            }}
            setValue={val => setOptionValue(val)}
            data={poolsCourtList}
            placeholder=""
            dropDownStyle={[
              styles.bestOfPickerButton,
              styles.poolPlayerSelectionButonView,
            ]}
            selectedTextStyle={editableScoreCardStyles.selectedRoundOptionText}
            containerStyle={editableScoreCardStyles.pickerListContainer}
            itemContainer={editableScoreCardStyles.listItemContainer}
          />
        </>
      );
    }
    return <CourtPlayerListView item={item} drag={drag} isActive={isActive} />;
  };

  const handleDragEnd = ({ data }: { data: ListItem[] }) => {
    const updatedPlayers: PoolPlayerType[] = [];
    let currentCourt: string | null = null;
    let isValidDrag = true;
    data.forEach(item => {
      if (item.type === BracketBuilderEnum.HEADER) {
        currentCourt = item.pool;
      } else if (item.type === BracketBuilderEnum.PLAYER) {
        if (currentCourt) {
          updatedPlayers.push({ ...item, pool: currentCourt });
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

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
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
          <NestableScrollContainer showsVerticalScrollIndicator={false}>
            <View style={globalStyles.flex1}>
              <View style={styles.playerSelectionRowView}>
                <CustomeDropDown
                  value={optionValue}
                  onChange={val => {
                    setTotalRounds(val?.totalRounds);
                  }}
                  setValue={val => setOptionValue(val)}
                  data={poolsCourtList}
                  placeholder=""
                  dropDownStyle={styles.bestOfPickerButton}
                  selectedTextStyle={
                    editableScoreCardStyles.selectedRoundOptionText
                  }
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
                  value={optionValue}
                  onChange={val => {
                    setTotalRounds(val?.totalRounds);
                  }}
                  setValue={val => setOptionValue(val)}
                  data={poolsDumyList}
                  placeholder=""
                  dropDownStyle={styles.bestOfPickerButton}
                  selectedTextStyle={
                    editableScoreCardStyles.selectedRoundOptionText
                  }
                  containerStyle={editableScoreCardStyles.pickerListContainer}
                  itemContainer={editableScoreCardStyles.listItemContainer}
                />

                <Text
                  style={styles.courtNumberText}
                  content={`${CountString.count0} ${t('Labels.contacts.matches')}`}
                />
              </View>

              {/* TODO: teamData is for team view */}
              <NestableDraggableFlatList
                data={dataWithHeaders}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                onDragEnd={handleDragEnd}
              />
              <Button
                onPress={() => {}}
                color={Color.chineseBlack}
                title={'Buttons.SAVE_GROUP_SETTING'}
                role={ButtonRole.primary}
                style={styles.buttonContainer}
              />
            </View>
          </NestableScrollContainer>
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default BracketPools;
