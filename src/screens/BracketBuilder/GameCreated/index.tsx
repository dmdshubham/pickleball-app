import { Fragment, useState } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import { EmptyFriendsIcon, PlusBlack } from '@assets/images';
import ScrollableTabs from '@components/BracketBuilder/UI/Game/ScrollableTabs';
import Button from '@components/Button';
import ProfileRatingCard from '@components/ProfileRatingCard';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Length,
  Percentages,
} from '@constants/common';
import { Buttons } from '@constants/labels';
import { RootState } from '@redux/store';
import GameNotAcceptedButton from '@components/BracketBuilder/UI/Game/GameNotAcceptButton';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import { BRACKET_INVITE_PLAYERS, INVITE_FRIENDS_TAB } from '@constants/screens';
import { push } from '@utils/navUtils';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';

import { scrollableTabs } from '../../../data/DummyDataList';
import { changePlayerObj } from '../../../models/playerModel';
import { bracketBuilderStyles } from '../styles';
import { styles } from './style';
import { GamesCreatedProps } from '../types';

const GamesCreated = ({
  isGameAccepted,
  playersPlayingData,
  showPlayerNameWithIcon
}: GamesCreatedProps) => {
  const { t } = useTranslation();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const [showJoinSuccess, setShowJoinSuccess] = useState<boolean>(false);

  const handleScrollableTabPress = (index: number) => {};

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
        canRemove={showPlayerNameWithIcon}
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
  const ListEmptyComponent = () => {
    return (
      <View>
        <EmptyFriendsIcon fillRule="evenodd" style={styles.emptyFriendsIcon} />
        <View style={bracketBuilderStyles.descriptionText}>
          <Text
            content="Labels.common.notInvitedAnyPlayersDes"
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontMedium1)}
            color={Color.lightWhite}
          />
        </View>
      </View>
    );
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
      {!playersPlayingData || playersPlayingData?.length === Length.length0 ? (
        <ListEmptyComponent />
      ) : null}
      {playersPlayingData?.length > Length.length0 ? (
        <Fragment>
          <ScrollableTabs
            tabs={scrollableTabs}
            onTabChange={handleScrollableTabPress}
          />
          <FlatList
            data={playersPlayingData}
            extraData={playersPlayingData}
            scrollEnabled={true}
            renderItem={renderProfiles}
            contentContainerStyle={styles.playerList}
          />
        </Fragment>
      ) : null}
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
