import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity, FlatList } from 'react-native';
import {
  Color,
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
import { DeleteTrashIcon, PlusBlack, VerticalDotsIcon } from '@assets/images';
import { editableScoreCardStyles } from '@screens/BracketBuilder/styles';
import { formatPlayerName, rf, rw } from '@utils/commonUtils';
import { BracketBuilderEnum, BracketFormatEnum, TeamsEnum } from '@enums/ENUM';
import ScoreInput from '../ScoreInput';
import { AddPlayerProps, EditableScoreCardProp } from '../../types';
import {
  playersListData,
  ScoreCardOptionsData,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { updateScoreFormatList } from '../../../../models/scoreFormatListModal';
import AbsoluteOptions from '../AbsoluteOptions';

const AddPlayer = ({
  onPress,
  playerName,
  playerProfileUrl,
  addPlayerStyle,
  disabled = false,
}: AddPlayerProps) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[editableScoreCardStyles.addPlayerWrapper, addPlayerStyle]}
      activeOpacity={Opacity.opacity6}
      onPress={onPress}>
      {playerProfileUrl ? (
        <Image
          style={editableScoreCardStyles.playerProfileStyle}
          source={{ uri: playerProfileUrl }}
        />
      ) : (
        <View style={editableScoreCardStyles.addPlayerButtonBackground}>
          <PlusBlack width={rw(IconSize.large5)} height={rw(IconSize.large5)} />
        </View>
      )}
      <Text
        style={editableScoreCardStyles.playerNameText}
        fontSize={rf(FontSizes.fontSmall2)}
        content={playerName ?? 'Labels.brackets.addPlayer'}
      />
    </TouchableOpacity>
  );
};

const EditableScoreCard = ({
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
  thirdPLayerInfo,
  fourthPlayerInfo,
}: EditableScoreCardProp) => {
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
  const [totalRounds, setTotalRounds] = useState<number>(CountInt.count1);
  const [optionValue, setOptionValue] = useState<string | number>(
    CountInt.count9.toString(),
  );
  const [maxScore, setMaxScore] = useState<number | string>(CountInt.count11);
  const [maxGames, setMaxGames] = useState<number | string>(CountInt.count1);
  const [showOptions, setShowOptions] = useState<boolean>(false);

  useEffect(() => {
    getScoreFormatsList();
  }, []);

  const scoreFormatList = updateScoreFormatList(scoreFormat);

  const [errorIndexes, setErrorIndexes] = useState<number[]>([]);

  const handleInputChange = (val: number, index: number) => {
    setErrorIndexes(prevState => {
      if (val > Number(maxScore)) {
        if (!prevState.includes(index)) {
          return [...prevState, index];
        }
      } else {
        return prevState.filter(i => i !== index);
      }
      return prevState;
    });
  };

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
      return updatedScores;
    });
  };

  const calculateResult = (
    updatedScores: { teamA: number; teamB: number }[],
  ) => {
    let teamAWins = 0;
    let teamBWins = 0;

    updatedScores.forEach(score => {
      if (score.teamA >= Number(maxScore) || score.teamB >= Number(maxScore)) {
        if (score.teamA > score.teamB && score.teamA >= Number(maxScore)) {
          teamAWins++;
        } else if (
          score.teamB > score.teamA &&
          score.teamB >= Number(maxScore)
        ) {
          teamBWins++;
        }
      }
    });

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
            val?.max_games && setTotalRounds(val?.max_games);
            val?.max_score && setMaxScore(val.max_score);
            val?.max_games && setMaxGames(val?.max_games);
            setShowOptions(false);
          }}
          setValue={val => setOptionValue(val)}
          data={scoreFormatList}
          placeholder=""
          dropDownStyle={editableScoreCardStyles.absolutePickerDropDown}
          selectedTextStyle={editableScoreCardStyles.selectedRoundOptionText}
          containerStyle={editableScoreCardStyles.absolutePickerListContainer}
          itemContainer={editableScoreCardStyles.listItemContainer}
          iconSize={Spacing.large3}
        />
      );
    } else {
      return null;
    }
  };

  return (
    <View
      style={[
        editableScoreCardStyles.cardContainer,
        totalRounds > Length.length1 && editableScoreCardStyles.absoluteStyles,
        style,
      ]}>
      {totalRounds > Length.length1 ? (
        <View style={editableScoreCardStyles.mainScoreAbsoluteStyle}>
          <ScoreInput
            roundType={BracketBuilderEnum.SINGLE}
            value={result.teamAWins.toString()}
            onChangeValue={() => {}}
            maxScore={maxScore}
            maxLength={Length.length1}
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
          />
        </View>
      ) : null}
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
            style={editableScoreCardStyles.topLeftTextStyle}
            color={Color.white}
          />
        )}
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
              width={rw(IconSize.large2)}
              height={rw(IconSize.large2)}
            />
          ) : (
            <VerticalDotsIcon
              width={rw(IconSize.large2)}
              height={rw(IconSize.large2)}
            />
          )}
        </TouchableOpacity>
        <AbsoluteOptions
          style={{ width: Percentages.percent80 }}
          data={ScoreCardOptionsData}
          isVisible={showOptions}
          onClickMenuItem={id => onClickMenuItem(id)}
          listFooterComponent={listFooterComponent}
          showItemSeparator={false}
        />
      </View>

      {!matchesScoreCard && (
        <CustomeDropDown
          value={optionValue}
          onChange={val => {
            val?.max_games && setTotalRounds(val?.max_games);
            val?.max_score && setMaxScore(val.max_score);
            val?.max_games && setMaxGames(val?.max_games);
          }}
          setValue={val => setOptionValue(val)}
          data={scoreFormatList}
          placeholder=""
          dropDownStyle={editableScoreCardStyles.bestOfPickerButton}
          selectedTextStyle={editableScoreCardStyles.selectedRoundOptionText}
          containerStyle={editableScoreCardStyles.pickerListContainer}
          itemContainer={editableScoreCardStyles.listItemContainer}
        />
      )}
      <View style={editableScoreCardStyles.rowContainer}>
        <View style={editableScoreCardStyles.firstTeamWrapper}>
          <AddPlayer
            playerName={
              formatPlayerName(firstPlayerInfo?.player ?? '', false) ?? ''
            } // Todo: this will come from api so as of now keeping this static
            playerProfileUrl={playersListData[CountInt.count0].image} // Todo: this will come from api so as of now keeping this static
            disabled
            addPlayerStyle={[
              editableScoreCardStyles.playerMarginStyle,
              gameType !== BracketFormatEnum.DOUBLES &&
                editableScoreCardStyles.singlePlayerMargin,
            ]}
          />
          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer
              playerProfileUrl={playersListData[CountInt.count0].image}
              playerName={
                formatPlayerName(secondPlayerInfo?.player ?? '', false) ?? ''
              }
              onPress={addSecondPlayer}
            />
          )}
        </View>
        <View style={editableScoreCardStyles.gameScoreWrapper}>
          <FlatList
            data={Array.from({ length: totalRounds })}
            renderItem={({ index }) => {
              const hasError = errorIndexes.includes(index);
              return (
                <View
                  style={
                    totalRounds > Length.length1
                      ? [
                          editableScoreCardStyles.multipleScoreBoxStyle,
                          hasError && editableScoreCardStyles.errorBorder,
                        ]
                      : editableScoreCardStyles.singleScoreStyle
                  }>
                  <ScoreInput
                    roundType={
                      totalRounds > Length.length1
                        ? BracketBuilderEnum.MULTIPLE
                        : BracketBuilderEnum.SINGLE
                    }
                    value="0"
                    onChangeValue={val => {
                      handleInputChange(Number(val), index);
                      handleScoreChange(Number(val), index, TeamsEnum.TEAM_A);
                    }}
                    maxScore={maxScore}
                  />
                  <Text
                    fontSize={rf(FontSizes.fontSmall2)}
                    style={editableScoreCardStyles.dashTextStyle}
                    content="-"
                  />
                  <ScoreInput
                    roundType={
                      totalRounds > Length.length1
                        ? BracketBuilderEnum.MULTIPLE
                        : BracketBuilderEnum.SINGLE
                    }
                    value="0"
                    onChangeValue={val => {
                      handleInputChange(Number(val), index);
                      handleScoreChange(Number(val), index, TeamsEnum.TEAM_B);
                    }}
                    maxScore={maxScore}
                  />
                </View>
              );
            }}
          />
        </View>
        <View style={editableScoreCardStyles.secondTeamWrapper}>
          <AddPlayer
            playerName={
              formatPlayerName(thirdPLayerInfo?.player ?? '', false) ?? ''
            }
            playerProfileUrl={playersListData[CountInt.count0].image}
            onPress={addThirdPlayer}
            addPlayerStyle={[
              editableScoreCardStyles.playerMarginStyle,
              gameType !== BracketFormatEnum.DOUBLES &&
                editableScoreCardStyles.singlePlayerMargin,
            ]}
          />
          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer
              playerProfileUrl={playersListData[CountInt.count0].image}
              playerName={
                formatPlayerName(fourthPlayerInfo?.player ?? '', false) ?? ''
              }
              onPress={addFourthPlayer}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default EditableScoreCard;
