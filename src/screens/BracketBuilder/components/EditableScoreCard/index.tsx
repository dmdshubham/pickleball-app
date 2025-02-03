import React, { useState } from 'react';
import { View, Image, TouchableOpacity, FlatList } from 'react-native';
import {
  CountInt,
  FontSizes,
  IconSize,
  Length,
  Opacity,
} from '@constants/common';
import Text from '@components/Text';
import { DeleteTrashIcon, PlusBlack } from '@assets/images';
import { editableScoreCardStyles } from '@screens/BracketBuilder/styles';
import { rf, rw } from '@utils/commonUtils';
import { BracketBuilderEnum, BracketFormatEnum } from '@enums/ENUM';
import ScoreInput from '../ScoreInput';
import { AddPlayerProps, EditableScoreCardProp } from '../../types';
import { gameRounds, playersListData } from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';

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
}: EditableScoreCardProp) => {
  const [totalRounds, setTotalRounds] = useState<number>(CountInt.count1);
  const [optionValue, setOptionValue] = useState<string | number>(
    CountInt.count2,
  );
  return (
    <View
      style={[
        editableScoreCardStyles.cardContainer,
        totalRounds > Length.length1 && editableScoreCardStyles.absoluteStyles,
        style,
      ]}>
      {totalRounds > Length.length1 ? (
        <View style={editableScoreCardStyles.mainScoreAbsolouteStyle}>
          <ScoreInput
            roundType={BracketBuilderEnum.SINGLE}
            value="0"
            onChangeValue={() => {}}
          />
          <Text
            fontSize={rf(FontSizes.fontSmall2)}
            style={editableScoreCardStyles.dashTextStyle}
            content="-"
          />
          <ScoreInput
            roundType={BracketBuilderEnum.SINGLE}
            value="0"
            onChangeValue={() => {}}
          />
        </View>
      ) : null}
      <TouchableOpacity
        style={editableScoreCardStyles.deleteIconButton}
        onPress={onPressDelete}
        activeOpacity={Opacity.opacity6}>
        <DeleteTrashIcon
          width={rw(IconSize.large2)}
          height={rw(IconSize.large2)}
        />
      </TouchableOpacity>
      <CustomeDropDown
        value={optionValue}
        onChange={val => {
          setTotalRounds(val?.totalRounds);
        }}
        setValue={val => setOptionValue(val)}
        data={gameRounds}
        placeholder=""
        dropDownStyle={editableScoreCardStyles.bestOfPickerButton}
        selectedTextStyle={editableScoreCardStyles.selectedRoundOptionText}
        containerStyle={editableScoreCardStyles.pickerListContainer}
        itemContainer={editableScoreCardStyles.listItemContainer}
      />
      <View style={editableScoreCardStyles.rowContainer}>
        <View style={editableScoreCardStyles.firstTeamWrapper}>
          <AddPlayer
            playerName={'A.\n Waters'} // Todo: this will come from api so as of now keeping this static
            playerProfileUrl={playersListData[0].image} // Todo: this will come from api so as of now keeping this static
            disabled
            addPlayerStyle={[
              editableScoreCardStyles.playerMarginStyle,
              gameType !== BracketFormatEnum.DOUBLES &&
                editableScoreCardStyles.singlePlayermargin,
            ]}
          />
          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer onPress={addSecondPlayer} />
          )}
        </View>
        <View style={editableScoreCardStyles.gameScoreWrapper}>
          <FlatList
            data={Array.from({ length: totalRounds })}
            renderItem={({}) => (
              <View
                style={
                  totalRounds > Length.length1
                    ? [
                        editableScoreCardStyles.multipleScoreBoxStyle,
                        scoreError && editableScoreCardStyles.errorBorder,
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
                  onChangeValue={() => {}}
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
                  onChangeValue={() => {}}
                />
              </View>
            )}
          />
        </View>
        <View style={editableScoreCardStyles.secondTeamWrapper}>
          <AddPlayer
            onPress={addThirdPlayer}
            addPlayerStyle={[
              editableScoreCardStyles.playerMarginStyle,
              gameType !== BracketFormatEnum.DOUBLES &&
                editableScoreCardStyles.singlePlayermargin,
            ]}
          />
          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer onPress={addFourthPlayer} />
          )}
        </View>
      </View>
    </View>
  );
};

export default EditableScoreCard;
