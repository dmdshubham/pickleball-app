import { useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Percentages,
} from '@constants/common';
import ScoreInput from '@screens/BracketBuilder/components/ScoreInput';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  PlayerConfirmation,
  PlayerConfirmationStatus,
} from '@enums/ENUM';
import { AddPlayerProps } from '@screens/BracketBuilder/types';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import RedDeclineIcon from '@assets/images/redDeclineIcon';
import { UnSelectedGrayRadio } from '@assets/images/unSelectedGrayRadio';
import SelectedYellowRadio from '@assets/images/selectedYellowRadio';
import { pendingResultScoreCardProps } from '@screens/UserProfile/types';
import GreenCheckMark from '@assets/images/greenCheckMark';
import { useTheme } from '@styles/theme/ThemeProvider';

const checkConfirmation = (status: string) => {
  switch (status) {
    case PlayerConfirmationStatus.UNDEFINED_CONFIRMATION_STATUS:
      return '';
    case PlayerConfirmationStatus.CONFIRMED_CONFIRMATION_STATUS:
      return <GreenCheckMark />;
    case PlayerConfirmationStatus.DISPUTED_CONFIRMATION_STATUS:
      return <RedDeclineIcon />;
  }
};

const AddPlayer = ({
  onPress,
  playerName,
  playerProfileUrl,
  addPlayerStyle,
  disabled = false,
  confirmed,
}: AddPlayerProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const isPlayerName =
    playerName && playerName?.length > CountInt.count1
      ? playerName
      : 'Labels.brackets.unnamed';
  const playerPicture = playerProfileUrl?.includes(BracketBuilderEnum.HTTP)
    ? { uri: playerProfileUrl }
    : CHAT_USER_DEFAULT_PIC;

  return (
    <TouchableOpacity
      disabled={true}
      style={[styles.addPlayerWrapper, addPlayerStyle]}
      activeOpacity={Opacity.opacity6}
      onPress={onPress}>
      <View style={styles.playerProfileWrapper}>
        <Image style={styles.playerProfileStyle} source={playerPicture} />
        <View style={styles.userStatusIcon}>
          {checkConfirmation(confirmed)}
        </View>
      </View>
      <Text
        style={styles.playerNameText}
        fontSize={FontSizes.fontSmall2}
        content={isPlayerName}
      />
    </TouchableOpacity>
  );
};

const ResultScoreCard = ({
  date,
  time,
  location,
  scores,
  team1,
  team2,
  myResponse,
  onConfirmResult,
  myResponseStatus,
  gameType,
  maxScore,
}: pendingResultScoreCardProps) => {
  const [openConfirmAlert, setOpenConfirmAlert] = useState<boolean>(false);
  const [openDeclineAlert, setOpenDeclineAlert] = useState<boolean>(false);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const getWinnerCounts = (
    scores: number[][],
  ): { team1Wins: number; team2Wins: number } => {
    let team1Wins = CountInt.count0;
    let team2Wins = CountInt.count0;
    scores.forEach(score => {
      const [team1Score, team2Score] = score;
      if (team1Score > team2Score) {
        team1Wins += 1;
      } else if (team2Score > team1Score) {
        team2Wins += 1;
      }
    });
    return { team1Wins, team2Wins };
  };

  const { team1Wins, team2Wins } = getWinnerCounts(scores);

  const getValidScores = (scores: number[][]): number[][] =>
    scores.filter(
      ([team1Score, team2Score]) => team1Score !== null && team2Score !== null,
    );

  return (
    <View
      style={[
        styles.cardContainer,
        styles.marginTopXL4,
        theme?.dark ? null : { borderColor: Color.textLight, borderWidth: 1 },
      ]}>
      {getValidScores(scores).length > CountInt.count1 ? (
        <View style={styles.mainScoreAbsoluteStyle}>
          <ScoreInput
            roundType={BracketBuilderEnum.SINGLE}
            onChangeValue={() => {}}
            value={team1Wins.toString()}
            maxLength={Length.length1}
            editable={false}
          />
          <Text
            fontSize={FontSizes.fontSmall2}
            style={styles.dashTextStyle}
            content="-"
          />
          <ScoreInput
            roundType={BracketBuilderEnum.SINGLE}
            value={team2Wins.toString()}
            onChangeValue={() => {}}
            maxLength={Length.length1}
            editable={false}
          />
        </View>
      ) : null}
      <View style={styles.marginTopM4}>
        <View style={[styles.topRowContainer]}>
          <Text
            content={date}
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            color={theme.colors.text}
          />
          <Text
            content={time}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            color={theme.colors.text}
          />
        </View>
      </View>
      {location ? (
        <Text
          content={location}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontMedium1}
          color={theme.colors.text}
        />
      ) : null}

      <View style={[styles.rowContainer, styles.marginTopL2]}>
        <View style={styles.firstTeamWrapper}>
          <View>
            <AddPlayer
              playerName={team1[0]?.name}
              addPlayerStyle={[
                styles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  styles.singlePlayerMargin,
              ]}
              playerProfileUrl={team1[0]?.profileUrl}
              confirmed={team1[0]?.confirmed}
            />
          </View>

          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer
              playerName={team1[1]?.name}
              addPlayerStyle={[
                styles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  styles.singlePlayerMargin,
              ]}
              playerProfileUrl={team1[1]?.profileUrl}
              confirmed={team1[1]?.confirmed}
            />
          )}
        </View>

        <View style={styles.gameScoreWrapper}>
          {getValidScores(scores).map((scoreSet, index) => {
            return (
              <View
                key={index}
                style={
                  getValidScores(scores).length > CountInt.count1
                    ? [
                        styles.multipleScoreBoxStyle,
                        styles.marginBottomS4,
                        theme.dark ? null : { backgroundColor: Color.white },
                      ]
                    : [styles.singleScoreBoxStyle]
                }>
                <TouchableOpacity
                  activeOpacity={Opacity.opacity8}
                  disabled={true}>
                  <ScoreInput
                    onChangeValue={() => {}}
                    roundType={
                      getValidScores(scores).length > CountInt.count1
                        ? BracketBuilderEnum.MULTIPLE
                        : BracketBuilderEnum.SINGLE
                    }
                    value={scoreSet[0]?.toString() ?? ''}
                    maxScore={maxScore}
                    editable={false}
                    scoreAchieved={scoreSet[CountInt.count0] === maxScore}
                  />
                </TouchableOpacity>
                <Text
                  fontSize={FontSizes.fontSmall2}
                  style={styles.dashTextStyle}
                  content="-"
                />
                <TouchableOpacity
                  activeOpacity={Opacity.opacity8}
                  disabled={true}>
                  <ScoreInput
                    onChangeValue={() => {}}
                    roundType={
                      getValidScores(scores).length > CountInt.count1
                        ? BracketBuilderEnum.MULTIPLE
                        : BracketBuilderEnum.SINGLE
                    }
                    value={scoreSet[1]?.toString() ?? ''}
                    maxScore={maxScore}
                    editable={false}
                    scoreAchieved={scoreSet[CountInt.count1] === maxScore}
                  />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        <View style={styles.secondTeamWrapper}>
          <View>
            <AddPlayer
              playerName={team2[0]?.name}
              addPlayerStyle={[
                styles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  styles.singlePlayerMargin,
              ]}
              playerProfileUrl={team2[0]?.profileUrl}
              confirmed={team2[0]?.confirmed}
            />
          </View>
          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer
              playerName={team2[1]?.name}
              addPlayerStyle={[
                styles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  styles.singlePlayerMargin,
              ]}
              playerProfileUrl={team2[1]?.profileUrl}
              confirmed={team2[1]?.confirmed}
            />
          )}
        </View>
      </View>

      {myResponse === PlayerConfirmation.NOT_CONFIRMED ? (
        <View style={[styles.btnContainer]}>
          <Button
            activeOpacity={Opacity.opacity7}
            onPress={() => setOpenDeclineAlert(true)}
            width={Percentages.percent45}
            title={'Buttons.DECLINE'}
            role={ButtonRole.transparentContainerYellow}
            color={Color.chineseBlack}
          />
          <Button
            activeOpacity={Opacity.opacity7}
            onPress={() => setOpenConfirmAlert(true)}
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={'Buttons.CONFIRM'}
            role={ButtonRole.primary}
          />
        </View>
      ) : (
        <View>
          <Text
            style={styles.changeResponseText}
            content="Labels.brackets.waitingOthers"
          />
          <Text
            style={[styles.changeResponseText]}
            content="Labels.brackets.changeYourResponse"
          />
          <View style={[styles.btnContainer]}>
            <TouchableOpacity
              onPress={() => setOpenDeclineAlert(true)}
              style={[
                styles.statusButtonView,
                myResponseStatus ==
                PlayerConfirmationStatus.DISPUTED_CONFIRMATION_STATUS
                  ? styles.statusSelectedButtonView
                  : null,
              ]}>
              {myResponseStatus ==
              PlayerConfirmationStatus.DISPUTED_CONFIRMATION_STATUS ? (
                <SelectedYellowRadio color={theme.colors.primary} />
              ) : (
                <UnSelectedGrayRadio />
              )}
              <Text
                fontSize={FontSizes.fontSmall2}
                style={styles.statusButtonText}
                content={
                  myResponseStatus ==
                  PlayerConfirmationStatus.DISPUTED_CONFIRMATION_STATUS
                    ? 'Buttons.DECLINED'
                    : 'Buttons.DECLINE'
                }
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setOpenConfirmAlert(true)}
              style={[
                styles.statusButtonView,
                myResponseStatus ==
                PlayerConfirmationStatus.CONFIRMED_CONFIRMATION_STATUS
                  ? styles.statusSelectedButtonView
                  : null,
              ]}>
              {myResponseStatus ==
              PlayerConfirmationStatus.CONFIRMED_CONFIRMATION_STATUS ? (
                <SelectedYellowRadio color={theme.colors.primary} />
              ) : (
                <UnSelectedGrayRadio />
              )}
              <Text
                fontSize={FontSizes.fontSmall2}
                style={styles.statusButtonText}
                content={
                  myResponseStatus ==
                  PlayerConfirmationStatus.CONFIRMED_CONFIRMATION_STATUS
                    ? 'Buttons.CONFIRMED'
                    : 'Buttons.CONFIRM'
                }
              />
            </TouchableOpacity>
          </View>
        </View>
      )}

      <CommonAlertModal
        isSheetVisible={openConfirmAlert}
        setSheetVisible={setOpenConfirmAlert}
        content={'Labels.brackets.confirmTheResults'}
        onPressFilledButton={() => {
          onConfirmResult(1), setOpenConfirmAlert(false);
        }}
        onPressTransparentButton={() => setOpenConfirmAlert(false)}
        filledButtonTitle={'Buttons.CONFIRM'}
        showBlurBackground={true}>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.interRegular}
          content="Labels.brackets.confirmPendingResultDesc"
          style={styles.alertDescription}
        />
      </CommonAlertModal>

      <CommonAlertModal
        isSheetVisible={openDeclineAlert}
        setSheetVisible={setOpenDeclineAlert}
        content={'Labels.brackets.declineTheResults'}
        onPressFilledButton={() => {
          onConfirmResult(2), setOpenDeclineAlert(false);
        }}
        onPressTransparentButton={() => setOpenDeclineAlert(false)}
        filledButtonTitle={'Buttons.DECLINE'}
        showBlurBackground={true}>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.interRegular}
          content="Labels.brackets.declineResultDesc"
          style={styles.alertDescription}
        />
      </CommonAlertModal>
    </View>
  );
};

export default ResultScoreCard;
