import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  FontSizes,
  Fonts,
} from '@constants/common';
import Text from '@components/Text';
import {
  bracketBuilderStyles,
  createAndPlayStyles,
} from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from './styles';
import RefreshIcon from '@assets/images/refreshIcon';
import {
  friendList,
  MatchRoundArray,
  tournamentResults,
} from '../../../../data/DummyDataList';
import {
  FriendsDataPropType,
  ScoreCardProps,
} from '@screens/BracketBuilder/types';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import SubPlayerModal from '@screens/BracketBuilder/components/SubPlayerModal';
import PlayerSearchModal from '@screens/BracketBuilder/components/PlayerSearchModal';
import PlayerStatusBadge from '@screens/BracketBuilder/components/PlayerStatusBadge';
import { formatNumber, rf } from '@utils/commonUtils';
import EditableScoreCard from '@screens/BracketBuilder/components/EditableScoreCard';
import { BracketFormatEnum } from '@enums/ENUM';

const MatchesList = ({}) => {
  const [activeRound, setActiveRound] = useState(CountInt.count2);
  const [openCompletedModal, setOpenCompletedModal] = useState<boolean>(false);
  const [openNewRoundModal, setOpenNewRoundModal] = useState<boolean>(false);
  const [openCompleteGameModal, setOpenCompleteGameModal] =
    useState<boolean>(false);
  const [startOverModal, setStartOverModal] = useState<boolean>(false);
  const [openCancelGameModal, setOpenCancelGameModal] =
    useState<boolean>(false);
  const [backToRoundModal, setBackToRoundModal] = useState<boolean>(false);
  const [showSubPlayerModal, setShowSubPlayerModal] = useState<boolean>(false);
  const [showSearchPlayerModal, setShowSearchPlayerModal] =
    useState<boolean>(false);
  const [showSubstituteAlert, setShowSubstituteAlert] =
    useState<boolean>(false);
  const [outPlayerDetails, setOutPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >(undefined);
  const [inPlayerDetails, setInPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >(undefined);

  const GameCard = ({ item }: { item: ScoreCardProps }) => {
    return (
      <EditableScoreCard
        topLeftText={item?.match}
        matchesScoreCard
        gameType={BracketFormatEnum.DOUBLES}
        onClickCancelGame={() => setOpenCancelGameModal(true)}
        onPressSubPlayer={() => setShowSubPlayerModal(true)}
        firstPlayerInfo={item?.team1[CountInt.count0]}
        secondPlayerInfo={item?.team1[CountInt.count1]}
        thirdPLayerInfo={item?.team2[CountInt.count0]}
        fourthPlayerInfo={item?.team2[CountInt.count1]}
      />
    );
  };

  const _handleSelectPlayer = (val: FriendsDataPropType) => {
    setInPlayerDetails(val);
    setShowSearchPlayerModal(false);
    setShowSubstituteAlert(true);
  };

  const _handleBlankSubstitution = () => {
    setInPlayerDetails(undefined);
    setShowSearchPlayerModal(false);
    setShowSubstituteAlert(true);
  };

  const SubstitutePlayerComponent = () => {
    return (
      <View>
        <PlayerStatusBadge
          profileUrl={outPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          subTitle={outPlayerDetails?.last_name ?? ''}
          title={outPlayerDetails?.first_name ?? ''}
          buttonTitle="Labels.brackets.out"
        />
        <Text
          fontSize={rf(FontSizes.fontMedium5)}
          style={createAndPlayStyles.willBeReplacedText}
          content={'Labels.brackets.willBeReplacedBy'}
        />
        <PlayerStatusBadge
          profileUrl={inPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          subTitle={'US UT, ' + formatNumber(inPlayerDetails?.phone ?? '')}
          title={
            inPlayerDetails?.first_name ?? 'Labels.brackets.unnamedSubstitution'
          }
          buttonTitle="Labels.brackets.in"
          backgroundColor={Color.dimGray}
          isBlankSubstitution={!inPlayerDetails}
        />
      </View>
    );
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.startMatchContainer}>
          <Text
            content={'10 matches remain'} // TODO : wIt will receive from API
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.remainMatch}
          />
          <TouchableOpacity
            onPress={() => setStartOverModal(true)}
            style={styles.startOverContainer}>
            <Text
              content={'Labels.brackets.startOver'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.remainMatch}
            />
            <View style={styles.refreshIconView}>
              <RefreshIcon />
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => setBackToRoundModal(true)}
          style={[styles.startOverContainer, styles.backRoundButton]}>
          <Text
            content={'Labels.brackets.backRound'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.remainMatch}
          />
        </TouchableOpacity>

        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          style={styles.roundsRow}>
          {MatchRoundArray.map((round, index) => (
            <TouchableOpacity
              key={index}
              style={styles.roundsView}
              onPress={() => setActiveRound(index)}>
              <Text
                content={round}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
                style={[
                  styles.roundText,
                  index === activeRound
                    ? styles.roundActive
                    : styles.roundInactive,
                ]}
              />
              {index === activeRound ? (
                <View style={styles.bottomBorder} />
              ) : null}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FlatList
          data={tournamentResults}
          extraData={tournamentResults}
          renderItem={GameCard}
          scrollEnabled={false}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
        />

        <Button
          onPress={() => setOpenCompletedModal(true)}
          color={Color.chineseBlack}
          title={'Buttons.COMPLETE'}
          role={ButtonRole.primary}
          style={bracketBuilderStyles.inviteCardTitleText}
        />
      </ScrollView>

      <CommonAlertModal
        showBlurBackground
        isSheetVisible={startOverModal}
        onPressFilledButton={() => setStartOverModal(false)}
        onPressTransparentButton={() => setStartOverModal(false)}
        setSheetVisible={setStartOverModal}
        content={'Labels.brackets.deleteAllRoundsDescription'}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCancelGameModal}
        setSheetVisible={setOpenCancelGameModal}
        content={'Labels.brackets.cancelGameDesc'}
        onPressFilledButton={() => setOpenCancelGameModal(false)}
        onPressTransparentButton={() => setOpenCancelGameModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={backToRoundModal}
        setSheetVisible={setBackToRoundModal}
        content={'Labels.brackets.deleteAllMatchesRound'}
        onPressFilledButton={() => setBackToRoundModal(false)}
        onPressTransparentButton={() => setBackToRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompletedModal}
        setSheetVisible={setOpenCompletedModal}
        content={'Labels.brackets.whatWouldYouLike'}
        onPressFilledButton={() => {
          setOpenCompletedModal(false), setOpenNewRoundModal(true);
        }}
        onPressTransparentButton={() => {
          setOpenCompletedModal(false), setOpenCompleteGameModal(true);
        }}
        filledButtonTitle={'Labels.brackets.completeStartNewRound'}
        transparentButtonTitle={'Labels.brackets.completeGameDay'}
        buttonDirection={FlexDirection.column}
      />

      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openNewRoundModal}
        setSheetVisible={setOpenNewRoundModal}
        content={'Labels.brackets.startNewRoundAlertMessage'}
        onPressFilledButton={() => setOpenNewRoundModal(false)}
        onPressTransparentButton={() => setOpenNewRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompleteGameModal}
        setSheetVisible={setOpenCompleteGameModal}
        content={'Labels.brackets.completeGameDayAlertMessage'}
        onPressFilledButton={() => setOpenCompleteGameModal(false)}
        onPressTransparentButton={() => setOpenCompleteGameModal(false)}
      />
      <SubPlayerModal
        data={friendList.slice(CountInt.count0, CountInt.count4)}
        onRequestClose={() => setShowSubPlayerModal(false)}
        isVisible={showSubPlayerModal}
        selectedPlayer={outPlayerDetails}
        onPressItem={val => {
          setOutPlayerDetails(val);
          setShowSubPlayerModal(false);
          setShowSearchPlayerModal(true);
        }}
      />
      <PlayerSearchModal
        onPressArrowLeft={() => setShowSearchPlayerModal(false)}
        onPressUser={_handleSelectPlayer}
        isVisible={showSearchPlayerModal}
        isMultiSelect={false}
        data={friendList}
        subPlayerDetails={outPlayerDetails}
        onPressBlankSubstitution={_handleBlankSubstitution}
      />
      <CommonAlertModal
        content={''}
        setSheetVisible={() => setShowSubstituteAlert(false)}
        isSheetVisible={showSubstituteAlert}
        showBlurBackground
        onPressFilledButton={() => setShowSubstituteAlert(false)}
        onPressTransparentButton={() => setShowSubstituteAlert(false)}
        filledButtonTitle={'Buttons.CONTINUE'}
        hideTextContent={true}
        transparentButtonTitle={'Buttons.CANCEL'}>
        <SubstitutePlayerComponent />
      </CommonAlertModal>
    </CommonSafeAreaView>
  );
};

export default MatchesList;
