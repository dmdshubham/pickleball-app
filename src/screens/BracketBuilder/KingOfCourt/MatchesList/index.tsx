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
import { useTranslation } from 'react-i18next';
import { bracketBuilderStyles } from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from './styles';
import RefreshIcon from '@assets/images/refreshIcon';
import {
  MatchRoundArray,
  tournamentResults,
} from '../../../../data/DummyDataList';
import ScoreCard from '@screens/BracketBuilder/components/ScoreCard';
import { ScoreCardProps } from '@screens/BracketBuilder/types';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';

const MatchesList = ({}) => {
  const { t } = useTranslation();
  const [activeRound, setActiveRound] = useState(CountInt.count2);
  const [startOverModal, setStartOverModal] = useState(false);
  const [openCancelGameModal, setOpenCancelGameModal] = useState(false);
  const [backToRoundModal, setBackToRoundModal] = useState(false);
  const [openCompletedModal, setOpenCompletedModal] = useState(false);
  const [openNewRoundModal, setOpenNewRoundModal] = useState(false);
  const [openCompleteGameModal, setOpenCompleteGameModal] = useState(false);

  const GameCard = ({ item }: { item: ScoreCardProps }) => {
    return (
      <ScoreCard
        onClickCancelGame={() => setOpenCancelGameModal(true)}
        item={item}
      />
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
        isSheetVisible={startOverModal}
        onPressFilledButton={() => setStartOverModal(false)}
        onPressTransparentButton={() => setStartOverModal(false)}
        setSheetVisible={setStartOverModal}
        content={'Labels.brackets.deleteAllRoundsDescription'}
      />
      <CommonAlertModal
        isSheetVisible={openCancelGameModal}
        setSheetVisible={setOpenCancelGameModal}
        content={'Labels.brackets.cancelGameDesc'}
        onPressFilledButton={() => setStartOverModal(false)}
        onPressTransparentButton={() => setStartOverModal(false)}
      />
      <CommonAlertModal
        isSheetVisible={backToRoundModal}
        setSheetVisible={setBackToRoundModal}
        content={'Labels.brackets.deleteAllmMtchesRound'}
        onPressFilledButton={() => setStartOverModal(false)}
        onPressTransparentButton={() => setStartOverModal(false)}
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
        isSheetVisible={openNewRoundModal}
        setSheetVisible={setOpenNewRoundModal}
        content={'Labels.brackets.startNewRoundAlertMessage'}
        onPressFilledButton={() => setOpenNewRoundModal(false)}
        onPressTransparentButton={() => setOpenNewRoundModal(false)}
      />
      <CommonAlertModal
        isSheetVisible={openCompleteGameModal}
        setSheetVisible={setOpenCompleteGameModal}
        content={'Labels.brackets.completeGameDayAlertMessage'}
        onPressFilledButton={() => setOpenCompleteGameModal(false)}
        onPressTransparentButton={() => setOpenCompleteGameModal(false)}
      />
    </CommonSafeAreaView>
  );
};

export default MatchesList;
