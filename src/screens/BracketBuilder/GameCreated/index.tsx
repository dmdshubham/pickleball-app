import { useState } from 'react';
import { FlatList, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { PlusBlack } from '@assets/images';
import ScrollableTabs from '@components/BracketBuilder/UI/Game/ScrollableTabs';
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import Button from '@components/Button';
import ProfileRatingCard from '@components/ProfileRatingCard';
import { ButtonRole, Color, FontSizes, Percentages } from '@constants/common';
import { Buttons } from '@constants/labels';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import {
  goingMemberList,
  scollableTabs,
  tabsForGameAttendee,
  tabsWithIcon,
} from '../../../data/DummyDataList';
import { changePlayerObj } from '../../../models/playerModel';
import { bracketBuilderStyles } from '../styles';
import { styles } from './style';
import { TabId } from '../types';
import GameNotAcceptedButton from '@components/BracketBuilder/UI/Game/GameNotAcceptButton';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import { useRoute } from '@react-navigation/native';
import { push } from '@utils/navUtils';
import { BRACKET_INVITE_PLAYERS, INVITE_FRIENDS_TAB } from '@constants/screens';

const GamesCreated = () => {
  const route = useRoute();
  const { isGameAccepted = false, isOrganiser = false } = route.params;

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const [activeTabId, setActiveTabId] = useState<TabId>('players');
  const [showJoinSuccess, setShowJoinSuccess] = useState<boolean>(false);

  const handleScrollableTabPress = (index: number) => {};
  const handleTabPress = (tabId: string) => {
    setActiveTabId(tabId);
  };

  const handleInviteFriend = () => {
    push(BRACKET_INVITE_PLAYERS, {
      initialTab: INVITE_FRIENDS_TAB,
    });
  };
  const removePlayer = () => {};

  const renderProfiles = ({ item, index }) => {
    const playerDetail = changePlayerObj(item);
    const isLoggedInUser = playerDetail.userId === userData?.uuid;
    if (isLoggedInUser) {
      playerDetail.userName = t('Labels.setStatus.You');
    }
    return (
      <ProfileRatingCard
        userDetails={playerDetail}
        removePlayer={removePlayer}
      />
    );
  };

  const handlePressAccept = () => {
    setShowJoinSuccess(true);
  };
  const handlePressDecline = () => {};
  const continueJoinGame = () => {
    setShowJoinSuccess(false);
  };

  const undoJoinGame = () => {
    setShowJoinSuccess(false);
  };
  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View style={bracketBuilderStyles.myGameContainer}>
        <TabWithIconAndCalendar
          datetime="Fri Dec 22 8:00 AM" //todo this will came from api, time been not taking it from local
          tabs={isOrganiser ? tabsWithIcon : tabsForGameAttendee}
          onTabPress={handleTabPress}
          activeTabId={activeTabId}
        />
        <View style={styles.buttonContainer}>
          <Button
            width={Percentages.hundred}
            color={Color.chineseBlack}
            title={Buttons.INVITE_PLAYERS}
            role={ButtonRole.primary}
            fontSize={FontSizes.fontMedium3}
            onPress={handleInviteFriend}
            titleStyle={styles.buttonTitleStyle}
            rightImageComponent={<PlusBlack />}
          />
        </View>
        <ScrollableTabs
          tabs={scollableTabs}
          onTabChange={handleScrollableTabPress}
        />
        <FlatList
          data={goingMemberList}
          extraData={goingMemberList}
          scrollEnabled={true}
          renderItem={renderProfiles}
          contentContainerStyle={styles.playerList}
        />
      </View>
      {!isGameAccepted && (
        <GameNotAcceptedButton
          handlePressAccept={handlePressAccept}
          handlePressDecline={handlePressDecline}
          isBackBtn={false}
          customStyle={styles.bottomBtnContainer}
        />
      )}
      {showJoinSuccess && (
        <JoinGameSuccessPopup
          onContinue={continueJoinGame}
          undoJoin={undoJoinGame}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default GamesCreated;
