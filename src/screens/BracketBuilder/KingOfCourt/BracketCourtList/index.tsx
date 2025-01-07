import React, { useState } from 'react';
import { View } from 'react-native';
import { ButtonRole, Color, Spacing } from '@constants/common';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { bracketBuilderStyles } from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from './styles';
import ToggleSwitch from '@components/ToggleSwitch';
import ArrowDown from '@assets/images/arrowDown 2';
import {
  NestableScrollContainer,
  NestableDraggableFlatList,
  RenderItem,
} from 'react-native-draggable-flatlist';
import {
  pollsDummyTeamsData,
  pollsDummyUserData,
} from '../../../../data/DummyDataList';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import {
  CourtTeamType,
  CourtType,
  RenderPlayerType,
} from '@screens/BracketBuilder/types';
import CourtPlayerListView from '@screens/BracketBuilder/components/CourtPlayerListView';

const BracketCourtList = ({}) => {
  const { t } = useTranslation();
  const [checkLockSwitch, setCheckLockSwitch] = useState(false);
  const [teamData, setTeamData] =
    useState<CourtTeamType[]>(pollsDummyTeamsData);
  const [userData, setUserData] = useState<CourtType[]>(pollsDummyUserData);

  const onCheckLockSwitch = (isEnabled: boolean) => {
    setCheckLockSwitch(isEnabled);
  };

  const renderCourt: RenderItem<CourtType> = ({ item }) => (
    <View>
      <Text style={styles.courtNameText} content={item.court} />
      <NestableDraggableFlatList
        data={item.player}
        // data={item.teams}
        renderItem={renderPlayer}
        keyExtractor={player => player.id}
        onDragEnd={({ data: updatedPlayers }) => {
          if (item.player) {
            const updatedCourts = userData.map(c =>
              c.court === item.court ? { ...c, player: updatedPlayers } : c,
            );
            setUserData(updatedCourts);
          } else {
            const updatedCourts = teamData.map(c =>
              c.court === item.court ? { ...c, player: updatedPlayers } : c,
            );
            setTeamData(updatedCourts);
          }
        }}
      />
    </View>
  );

  const renderPlayer = ({ item, drag, isActive }: RenderPlayerType) => (
    <CourtPlayerListView item={item} drag={drag} isActive={isActive} />
  );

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
          <View style={globalStyles.flex1}>
            <View style={styles.playerSelectionRowView}>
              <View style={styles.playerSelectionButonView}>
                <Text style={styles.courtNumberText} content={'3 Courts'} />
                <View style={styles.marginLeftMedium}>
                  <ArrowDown />
                </View>
              </View>
              <Text
                style={styles.courtNumberText}
                content={'Labels.brackets.playersNumber'}
              />
            </View>
            <View
              style={[
                styles.playerSelectionButonView,
                styles.marginTopMedium4,
              ]}>
              {/* TODO : This will get from API */}
              <Text style={styles.courtNumberText} content={'1 to 15 by 2'} />
              <View style={styles.marginLeftMedium}>
                <ArrowDown />
              </View>
            </View>

            {/* TODO: teamData is for team view */}
            <NestableScrollContainer
              style={{ marginTop: Spacing.medium3 }}
              showsVerticalScrollIndicator={false}>
              <NestableDraggableFlatList
                // data={teamData}
                data={userData}
                renderItem={renderCourt}
                keyExtractor={item => item.court}
              />
            </NestableScrollContainer>
            <Button
              onPress={() => {}}
              color={Color.chineseBlack}
              title={'Buttons.SAVE_GROUP_SETTING'}
              role={ButtonRole.primary}
            />
          </View>
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default BracketCourtList;
