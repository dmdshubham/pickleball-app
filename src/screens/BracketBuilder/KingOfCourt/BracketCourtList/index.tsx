import React, { useState } from 'react';
import { View } from 'react-native';
import { ButtonRole, Color, CountInt } from '@constants/common';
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
  dummyCourtOrder,
  pollsDummyTeamsData,
  pollsDummyUserData,
  poolsCourtList,
} from '../../../../data/DummyDataList';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import {
  CourtPlayerType,
  CourtTeamType,
  HeaderItem,
  PlayerItem,
} from '@screens/BracketBuilder/types';
import CourtPlayerListView from '@screens/BracketBuilder/components/CourtPlayerListView';
import { BracketBuilderEnum } from '@enums/ENUM';
import CustomeDropDown from '@components/CustomeDropDown';

type ListItem = HeaderItem | PlayerItem;

const BracketCourtList = ({}) => {
  const { t } = useTranslation();
  const [checkLockSwitch, setCheckLockSwitch] = useState(false);
  const [teamData, setTeamData] =
    useState<CourtTeamType[]>(pollsDummyTeamsData);
  const [userData, setUserData] =
    useState<CourtPlayerType[]>(pollsDummyUserData);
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
    dummyCourtOrder.forEach(court => {
      result.push({
        id: `${BracketBuilderEnum.HEADER}-${court}`,
        court,
        type: BracketBuilderEnum.HEADER,
      });
      const playersInCourt = userData.filter(player => player.court === court);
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
      return <Text style={styles.courtNameText} content={item.court} />;
    }
    return <CourtPlayerListView item={item} drag={drag} isActive={isActive} />;
  };

  const handleDragEnd = ({ data }: { data: ListItem[] }) => {
    const updatedPlayers: CourtPlayerType[] = [];
    let currentCourt: string | null = null;
    data.forEach(item => {
      if (item.type === BracketBuilderEnum.HEADER) {
        currentCourt = item.court;
      } else if (item.type === BracketBuilderEnum.PLAYER && currentCourt) {
        updatedPlayers.push({ ...item, court: currentCourt });
      }
    });
    setUserData(updatedPlayers);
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
              content={'Labels.brackets.lockOptText'}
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
                  data={poolsCourtList}
                  placeholder=""
                  dropDownStyle={styles.bestOfPickerButton}
                  selectedTextStyle={
                    editableScoreCardStyles.selectedRoundOptionText
                  }
                  containerStyle={editableScoreCardStyles.pickerListContainer}
                  itemContainer={editableScoreCardStyles.listItemContainer}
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

export default BracketCourtList;
