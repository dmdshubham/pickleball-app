import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Length,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import Text from '@components/Text';
import {
  CHAT_USER_DEFAULT_PIC,
  DeleteTrashIcon,
  PlusBlack,
  VerticalDotsIcon,
} from '@assets/images';
import { createEditableScoreCardStyles } from '@screens/BracketBuilder/styles';
import { formatPlayerName, rf, rw } from '@utils/commonUtils';
import { BracketBuilderEnum, BracketFormatEnum, TeamsEnum } from '@enums/ENUM';
import ScoreInput from '../ScoreInput';
import { AddPlayerProps, EditableScoreCardProp } from '../../types';
import {
  ScoreCardCancelOptionData,
  ScoreCardOptionsData,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { updateScoreFormatList } from '../../../../models/scoreFormatListModal';
import AbsoluteOptions from '../AbsoluteOptions';
import { DropDownDataProps } from '@components/CustomeDropDown/types';
import { isAndroid, isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
import globalStyles from '@styles/globalStyles';

const AddPlayer = ({
  onPress,
  playerName,
  playerProfileUrl,
  addPlayerStyle,
  disabled = false,
}: AddPlayerProps) => {
  const isPlayerName =
    playerName && playerName?.length > CountInt.count1
      ? playerName
      : 'Labels.brackets.unnamed';
  const playerPicture = playerProfileUrl?.includes(BracketBuilderEnum.HTTP)
    ? { uri: playerProfileUrl }
    : CHAT_USER_DEFAULT_PIC;
  const { theme } = useTheme();
  const editableScoreCardStyles = createEditableScoreCardStyles(theme);

  return (
    <TouchableOpacity
      disabled={disabled}
      style={[editableScoreCardStyles.addPlayerWrapper, addPlayerStyle]}
      activeOpacity={Opacity.opacity6}
      onPress={onPress}>
      {!disabled ? (
        <>
          {playerProfileUrl || playerName ? (
            <View style={editableScoreCardStyles.playerProfileWrapper}>
              <Image
                style={editableScoreCardStyles.playerProfileStyle}
                source={playerPicture}
              />
            </View>
          ) : (
            <View style={editableScoreCardStyles.addPlayerButtonBackground}>
              <PlusBlack
                color={theme.colors.background}
                width={rw(IconSize.large5)}
                height={rw(IconSize.large5)}
              />
            </View>
          )}
          <Text
            style={editableScoreCardStyles.playerNameText}
            fontSize={rf(FontSizes.fontSmall2)}
            content={
              playerName && playerName?.length > CountInt.count0
                ? playerName
                : 'Labels.brackets.addPlayer'
            }
          />
        </>
      ) : (
        <>
          <View style={editableScoreCardStyles.playerProfileWrapper}>
            <Image
              style={editableScoreCardStyles.playerProfileStyle}
              source={playerPicture}
            />
          </View>
          <Text
            style={editableScoreCardStyles.playerNameText}
            fontSize={rf(FontSizes.fontSmall2)}
            content={isPlayerName}
          />
        </>
      )}
    </TouchableOpacity>
  );
};

const EditableScoreCard = React.forwardRef(
  (
    {
      onPressDelete,
      addFourthPlayer,
      addSecondPlayer,
      addThirdPlayer,
      style,
      gameType,
      scoreError,
      matchesScoreCard = false,
      topLeftText,
      onPressSubPlayer,
      onClickCancelGame,
      firstPlayerInfo,
      secondPlayerInfo,
      thirdPlayerInfo,
      fourthPlayerInfo,
      disabledPlayerButton,
      scoreEditable = true,
      scoreFormatId,
      roundScores,
      onPressScore,
      disabledScoreClick = false,
      isUpdateScore,
      scoreListContentContainer,
      listStyle,
      onScoreChange,
      matchResults,
      handleOnChangeScore,
      isGameComplete,
      isOrganizer,
      isGameCancelled,
      onPressUnCancel,
      showScoreFormat,
      showByePlayers,
      byePlayersData,
      teamOneScoreAutoFocus,
      isMatchComplete,
    }: EditableScoreCardProp,
    ref,
  ) => {
    const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
    const scoreFormatList = updateScoreFormatList(scoreFormat);
    const [showOptions, setShowOptions] = useState<boolean>(false);
    const [scoreFormatInfo, setScoreFormatInfo] = useState<DropDownDataProps>();
    const { theme } = useTheme();
    const editableScoreCardStyles = createEditableScoreCardStyles(theme);

    useEffect(() => {
      if (scoreFormatId && scoreFormatList.length > 0) {
        const selectedOption = scoreFormatList.find(
          item => item.value === scoreFormatId,
        );
        if (selectedOption) {
          setScoreFormatInfo(prev => {
            if (JSON.stringify(prev) !== JSON.stringify(selectedOption)) {
              return selectedOption;
            }
            return prev;
          });
        }
      }
    }, [scoreFormatId, scoreFormatList]);

    const { optionValue, totalRounds, maxScore, winBy } = useMemo(() => {
      return {
        optionValue: scoreFormatInfo?.value ?? '',
        totalRounds: scoreFormatInfo?.max_games ?? CountInt.count0,
        maxScore: scoreFormatInfo?.max_score ?? CountInt.count0,
        winBy: scoreFormatInfo?.win_difference ?? CountInt.count1,
      };
    }, [scoreFormatInfo]);

    useEffect(() => {
      getScoreFormatsList();
    }, []);

    const [scores, setScores] = useState<{ teamA: number; teamB: number }[]>(
      Array.from({ length: totalRounds }, () => ({ teamA: 0, teamB: 0 })),
    );

    const [result, setResult] = useState<{
      teamAWins: number;
      teamBWins: number;
    }>({
      teamAWins: 0,
      teamBWins: 0,
    });

    const handleScoreChange = (
      val: number,
      index: number,
      team: TeamsEnum.TEAM_A | TeamsEnum.TEAM_B,
    ) => {
      setScores(prevScores => {
        const updatedScores = [...prevScores];
        if (!updatedScores[index]) {
          updatedScores[index] = { teamA: 0, teamB: 0 };
        }
        updatedScores[index][team] = val;
        calculateResult(updatedScores);
        onScoreChange && onScoreChange(updatedScores);
        return updatedScores;
      });
    };

    const calculateResult = (
      updatedScores: { teamA: number; teamB: number }[],
    ) => {
      let teamAWins = CountInt.count0;
      let teamBWins = CountInt.count0;

      updatedScores.forEach(score => {
        if (score.teamA > CountInt.count0 || score.teamB > CountInt.count0) {
          if (score.teamA > score.teamB) {
            teamAWins++;
          } else if (score.teamB > score.teamA) {
            teamBWins++;
          }
        }
      });
      matchResults && matchResults({ teamAWins, teamBWins });
      setResult({ teamAWins, teamBWins });
    };

    const _handlePressVerticalDots = () => {
      setShowOptions(!showOptions);
    };

    const onClickMenuItem = (id: string | number) => {
      if (id === CountInt.count1) {
        onClickCancelGame && onClickCancelGame();
        setShowOptions(false);
      } else if (id === CountInt.count2) {
        onPressSubPlayer && onPressSubPlayer();
        setShowOptions(false);
      } else if (id === CountInt.count3) {
        onPressUnCancel && onPressUnCancel();
        setShowOptions(false);
      } else {
        setShowOptions(false);
      }
    };

    const listFooterComponent = () => {
      if (matchesScoreCard) {
        return (
          <CustomeDropDown
            value={optionValue}
            onChange={val => {
              setShowOptions(false);
              handleOnChangeScore && handleOnChangeScore(val?.value);
            }}
            data={scoreFormatList}
            dropDownStyle={editableScoreCardStyles.absolutePickerDropDown}
            selectedTextStyle={
              editableScoreCardStyles.selectedPickerRoundOptionText
            }
            containerStyle={editableScoreCardStyles.absolutePickerListContainer}
            itemContainer={editableScoreCardStyles.listItemContainer}
            iconSize={Spacing.large3}
          />
        );
      } else {
        return null;
      }
    };

    React.useImperativeHandle(ref, () => ({
      show: () => setShowOptions(true),
      hide: () => setShowOptions(false),
    }));

    const roundsData = Array.from({ length: totalRounds }).map((_, index) => ({
      teamOneScore:
        roundScores[`team_one_game_${index + CountInt.count1}_score`] ||
        CountInt.count0,
      teamTwoScore:
        roundScores[`team_two_game_${index + CountInt.count1}_score`] ||
        CountInt.count0,
    }));

    const isInvalidRoundScore = (
      teamAScore: number,
      teamBScore: number,
      max_score: number,
      win_by: number,
    ): boolean => {
      if (teamAScore === CountInt.count0 && teamBScore === CountInt.count0)
        return false;

      const scoreDiff = Math.abs(teamAScore - teamBScore);
      const winningScore = Math.max(teamAScore, teamBScore);

      // Win by 1 rule
      if (win_by === CountInt.count1) {
        if (winningScore !== max_score) return true; // Must be exactly max
        if (scoreDiff < CountInt.count1) return true; // Must have a winner
      } else {
        // Win by 2 or more
        if (scoreDiff < win_by) return true; // Difference must match
        if (teamAScore > max_score && scoreDiff > win_by) return true;
        if (teamBScore > max_score && scoreDiff > win_by) return true;
        if (winningScore < max_score) return true; // Winner must reach at least max
      }

      return false;
    };

    return (
      <View
        ref={ref}
        style={[
          editableScoreCardStyles.cardContainer,
          totalRounds > Length.length1 &&
            editableScoreCardStyles.absoluteStyles,
          style,
        ]}>
        {!isUpdateScore && totalRounds > Length.length1 ? (
          <View style={editableScoreCardStyles.mainScoreAbsoluteStyle}>
            <ScoreInput
              roundType={BracketBuilderEnum.SINGLE}
              value={result.teamAWins.toString()}
              onChangeValue={() => {}}
              maxScore={maxScore}
              maxLength={Length.length1}
              editable={false}
            />
            <Text
              fontSize={rf(FontSizes.fontSmall2)}
              style={editableScoreCardStyles.dashTextStyle}
              content="-"
            />
            <ScoreInput
              roundType={BracketBuilderEnum.SINGLE}
              value={result.teamBWins.toString()}
              onChangeValue={() => {}}
              maxScore={maxScore}
              maxLength={Length.length1}
              editable={false}
            />
          </View>
        ) : null}
        {!isUpdateScore && (
          <TouchableWithoutFeedback>
            <View
              style={[
                editableScoreCardStyles.topRowContainer,
                !topLeftText ? editableScoreCardStyles.contentAlignment : {},
              ]}>
              {topLeftText && (
                <Text
                  content={topLeftText}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontSmall4}
                  lineHeight={Spacing.large2}
                  style={editableScoreCardStyles.topLeftTextStyle}
                />
              )}
              {!isGameComplete && isOrganizer && (
                <TouchableOpacity
                  style={editableScoreCardStyles.deleteIconButton}
                  onPress={() => {
                    if (!matchesScoreCard) {
                      onPressDelete && onPressDelete();
                    } else {
                      _handlePressVerticalDots();
                    }
                  }}
                  activeOpacity={Opacity.opacity6}>
                  {!matchesScoreCard ? (
                    <DeleteTrashIcon
                      pathFill={theme.colors.primary}
                      width={rw(IconSize.large2)}
                      height={rw(IconSize.large2)}
                    />
                  ) : (
                    <VerticalDotsIcon
                      pathFill={theme.colors.iconColor}
                      width={rw(IconSize.large2)}
                      height={rw(IconSize.large2)}
                    />
                  )}
                </TouchableOpacity>
              )}
              <AbsoluteOptions
                style={{ width: Percentages.percent80 }}
                data={
                  isGameCancelled
                    ? ScoreCardCancelOptionData
                    : ScoreCardOptionsData
                }
                isVisible={showOptions}
                onClickMenuItem={id => onClickMenuItem(id)}
                listFooterComponent={
                  isGameCancelled || isMatchComplete
                    ? null
                    : listFooterComponent
                }
                showItemSeparator={false}
              />
            </View>
          </TouchableWithoutFeedback>
        )}
        {!matchesScoreCard && (
          <CustomeDropDown
            value={optionValue}
            onChange={val => {
              handleOnChangeScore && handleOnChangeScore(val?.value);
            }}
            data={scoreFormatList}
            dropDownStyle={editableScoreCardStyles.bestOfPickerButton}
            selectedTextStyle={editableScoreCardStyles.selectedRoundOptionText}
            containerStyle={editableScoreCardStyles.pickerListContainer}
            itemContainer={editableScoreCardStyles.listItemContainer}
            placeholderStyle={editableScoreCardStyles.placeHolderTextStyle}
          />
        )}
        {showScoreFormat && (
          <Text
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={scoreFormatInfo?.label}
            style={[
              editableScoreCardStyles.scoreFormatText,
              totalRounds > Length.length1 &&
                editableScoreCardStyles.textMargins,
            ]}
          />
        )}
        <View style={editableScoreCardStyles.rowContainer}>
          <View style={editableScoreCardStyles.firstTeamWrapper}>
            <AddPlayer
              playerName={
                formatPlayerName(firstPlayerInfo?.name ?? '', false) ?? ''
              }
              playerProfileUrl={firstPlayerInfo?.profile}
              disabled
              addPlayerStyle={[
                editableScoreCardStyles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  editableScoreCardStyles.singlePlayerMargin,
              ]}
            />
            {gameType === BracketFormatEnum.DOUBLES && (
              <AddPlayer
                playerProfileUrl={secondPlayerInfo?.profile}
                playerName={
                  formatPlayerName(secondPlayerInfo?.name ?? '', false) ?? ''
                }
                onPress={addSecondPlayer}
                disabled={disabledPlayerButton}
              />
            )}
          </View>
          <View style={editableScoreCardStyles.gameScoreWrapper}>
            <FlatList
              data={roundsData ?? []}
              style={listStyle}
              contentContainerStyle={scoreListContentContainer}
              scrollEnabled={false}
              renderItem={({ item, index }) => {
                const teamAScore = scores[index]?.teamA;
                const teamBScore = scores[index]?.teamB;

                const showError = isInvalidRoundScore(
                  teamAScore,
                  teamBScore,
                  Number(maxScore),
                  Number(winBy),
                );

                return (
                  <View
                    style={[
                      totalRounds > Length.length1
                        ? [
                            editableScoreCardStyles.multipleScoreBoxStyle,
                            showError && editableScoreCardStyles.errorBorder,
                            isGameCancelled &&
                              editableScoreCardStyles.gameCancelledStyle,
                          ]
                        : editableScoreCardStyles.singleScoreStyle,
                    ]}>
                    <TouchableOpacity
                      activeOpacity={Opacity.opacity8}
                      disabled={disabledScoreClick}
                      style={{
                        pointerEvents:
                          isAndroid && showOptions ? 'none' : 'box-none',
                      }}
                      onPress={() => {
                        onPressScore && onPressScore();
                      }}>
                      <ScoreInput
                        onPressInput={() => {
                          if (disabledScoreClick) return;
                          else {
                            isiOS && onPressScore && onPressScore();
                          }
                        }}
                        roundType={
                          totalRounds > Length.length1
                            ? BracketBuilderEnum.MULTIPLE
                            : BracketBuilderEnum.SINGLE
                        }
                        value={String(item.teamOneScore)}
                        onChangeValue={val => {
                          handleScoreChange(
                            Number(val),
                            index,
                            TeamsEnum.TEAM_A,
                          );
                        }}
                        maxScore={maxScore ? maxScore : CountInt.count0}
                        editable={scoreEditable}
                        isGameCancelled={
                          (isGameComplete &&
                            item.teamOneScore === CountInt.count0 &&
                            item.teamTwoScore === CountInt.count0) ||
                          isGameCancelled
                        }
                        selectTextOnFocus
                        isError={showError}
                        scoreAchieved={
                          (teamAScore === maxScore && teamBScore < maxScore) ||
                          teamAScore > teamBScore
                        }
                        autoFocus={teamOneScoreAutoFocus}
                      />
                    </TouchableOpacity>

                    <Text
                      fontSize={rf(FontSizes.fontSmall2)}
                      style={editableScoreCardStyles.dashTextStyle}
                      content="-"
                    />
                    <TouchableOpacity
                      style={{
                        pointerEvents:
                          isAndroid && showOptions ? 'none' : 'box-none',
                      }}
                      activeOpacity={Opacity.opacity8}
                      disabled={disabledScoreClick}
                      onPress={() => {
                        isAndroid && onPressScore && onPressScore();
                      }}>
                      <ScoreInput
                        onPressInput={() => {
                          if (disabledScoreClick) return;
                          else {
                            isiOS && onPressScore && onPressScore();
                          }
                        }}
                        roundType={
                          totalRounds > Length.length1
                            ? BracketBuilderEnum.MULTIPLE
                            : BracketBuilderEnum.SINGLE
                        }
                        value={String(item.teamTwoScore)}
                        onChangeValue={val => {
                          handleScoreChange(
                            Number(val),
                            index,
                            TeamsEnum.TEAM_B,
                          );
                        }}
                        maxScore={maxScore ? maxScore : CountInt.count0}
                        editable={scoreEditable}
                        isGameCancelled={
                          (isGameComplete &&
                            item.teamTwoScore === CountInt.count0 &&
                            item.teamOneScore === CountInt.count0) ||
                          isGameCancelled
                        }
                        selectTextOnFocus
                        isError={showError}
                        scoreAchieved={
                          (teamBScore === maxScore && teamAScore < maxScore) ||
                          teamBScore > teamAScore
                        }
                        autoFocus={false}
                      />
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
          </View>
          <View style={editableScoreCardStyles.secondTeamWrapper}>
            <AddPlayer
              playerName={
                formatPlayerName(thirdPlayerInfo?.name ?? '', false) ?? ''
              }
              playerProfileUrl={thirdPlayerInfo?.profile}
              onPress={addThirdPlayer}
              addPlayerStyle={[
                editableScoreCardStyles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  editableScoreCardStyles.singlePlayerMargin,
              ]}
              disabled={disabledPlayerButton}
            />
            {gameType === BracketFormatEnum.DOUBLES && (
              <AddPlayer
                playerProfileUrl={fourthPlayerInfo?.profile}
                playerName={
                  formatPlayerName(fourthPlayerInfo?.name ?? '', false) ?? ''
                }
                onPress={addFourthPlayer}
                disabled={disabledPlayerButton}
              />
            )}
          </View>
        </View>
        {showByePlayers && byePlayersData && (
          <>
            <View style={editableScoreCardStyles.itemLineSeparator} />
            <FlatList
              keyExtractor={(_, byeIdx) => byeIdx?.toString()}
              data={byePlayersData}
              extraData={byePlayersData}
              renderItem={({ item: byePlayerItem, index }) => (
                <View style={editableScoreCardStyles.byePlayerRowContainer}>
                  <View
                    style={[
                      editableScoreCardStyles.rowContainer,
                      globalStyles.flex1,
                    ]}>
                    <View
                      style={[
                        editableScoreCardStyles.playerProfileWrapper,
                        {
                          marginRight: rw(Spacing.small4),
                        },
                      ]}>
                      <Image
                        source={
                          byePlayerItem.profile_image
                            ? { uri: byePlayerItem.profile_image }
                            : CHAT_USER_DEFAULT_PIC
                        }
                        style={editableScoreCardStyles.playerProfileStyle}
                      />
                    </View>
                    <Text
                      content={byePlayerItem.name}
                      fontFamily={Fonts.workSansMedium}
                      fontSize={FontSizes.fontSmall4}
                      lineHeight={Spacing.medium4}
                    />
                  </View>
                  <Text
                    content={'Labels.brackets.bye'}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    lineHeight={Spacing.medium4}
                  />
                </View>
              )}
            />
          </>
        )}
      </View>
    );
  },
);

export default EditableScoreCard;
