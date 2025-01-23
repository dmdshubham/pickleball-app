import { PlusBlack } from '@assets/images';
import GameNotAcceptedButton from '@components/BracketBuilder/UI/Game/GameNotAcceptButton';
import ScrollableTabs from '@components/BracketBuilder/UI/Game/ScrollableTabs';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ProfileRatingCard from '@components/ProfileRatingCard';
import { ButtonRole, Color, FontSizes, Percentages } from '@constants/common';
import { Buttons } from '@constants/labels';
import { BRACKET_INVITE_PLAYERS, INVITE_FRIENDS_TAB } from '@constants/screens';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { RootState } from '@redux/store';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import { push } from '@utils/navUtils';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, View } from 'react-native';
import { useSelector } from 'react-redux';
import { gameId, scollableTabs } from '../../../data/DummyDataList';
import GameListEmptyView from '../components/GameListEmptyView';
import { bracketBuilderStyles } from '../styles';
import { GamesCreatedProps, Members, UpdatedGameInvitations } from '../types';
import { styles } from './style';

const GamesCreated = ({ isGameAccepted }: GamesCreatedProps) => {
  const { t } = useTranslation();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { gameInvitations, getPickupGameInvitations } = useGameRequest();
  const [updatedGameInvitations, setUpdatedGameInvitations] =
    useState<UpdatedGameInvitations | null>(null);

  const [activeTab, setActiveTab] = useState<number>(0);
  const [memberList, setMemberList] = useState<Members[] | null>(null);

  useEffect(() => {
    if (gameId) {
      getPickupGameInvitations(gameId);
    }
  }, [gameId]);

  useEffect(() => {
    if (gameInvitations?.response) {
      const updatedResponse = JSON.parse(
        JSON.stringify(gameInvitations.response),
      );
      scollableTabs.forEach(item => {
        const key = item.label.toLowerCase().replace(' ', '_');
        if (updatedResponse[key] !== undefined) {
          updatedResponse[key] = {
            ...updatedResponse[key],
            label: item?.label,
          };
        }
      });
      setUpdatedGameInvitations({
        ...gameInvitations,
        response: updatedResponse,
      });
    }
  }, [gameInvitations, scollableTabs]);

  const [showJoinSuccess, setShowJoinSuccess] = useState<boolean>(false);

  const handleScrollableTabPress = (index: number) => {
    setActiveTab(index);
  };

  const getMemberListByTabId = (tabId: number) => {
    const tabsArray = Object.values(updatedGameInvitations?.response || {});
    if (tabId >= 0 && tabId < tabsArray.length) {
      setMemberList(tabsArray[tabId].list);
      return tabsArray[tabId].list;
    } else {
      setMemberList([]);
      return [];
    }
  };

  useEffect(() => {
    if (updatedGameInvitations?.response) {
      getMemberListByTabId(activeTab);
    }
  }, [activeTab]);

  const handleInviteFriend = () => {
    push(BRACKET_INVITE_PLAYERS, {
      initialTab: INVITE_FRIENDS_TAB,
    });
  };
  const removePlayer = () => {};

  const renderProfiles = ({ item }) => {
    const userDetails = {
      userName: item?.first_name + ' ' + item?.last_name,
      userId: item?.uuid,
      profileImage: item?.profile_image,
    };
    const isLoggedInUser = userDetails.userId === userData?.uuid;
    if (isLoggedInUser) {
      userDetails.userName = t('Labels.setStatus.You');
    }
    return (
      <ProfileRatingCard
        userDetails={userDetails}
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
      {updatedGameInvitations?.response && (
        <ScrollableTabs
          tabs={updatedGameInvitations?.response}
          onTabChange={handleScrollableTabPress}
        />
      )}
      <FlatList
        data={memberList}
        extraData={memberList}
        scrollEnabled={true}
        renderItem={renderProfiles}
        contentContainerStyle={styles.playerList}
        ListEmptyComponent={<GameListEmptyView tab={activeTab} />}
      />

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
