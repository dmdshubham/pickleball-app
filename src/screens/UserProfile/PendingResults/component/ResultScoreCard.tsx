import { useEffect, useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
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
import { BracketBuilderEnum, BracketFormatEnum } from '@enums/ENUM';
import { AddPlayerProps } from '@screens/BracketBuilder/types';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import YellowCheckMark from '@assets/images/yellowCheckMark';
import RedDeclineIcon from '@assets/images/redDeclineIcon';
import { UnSelectedGrayRadio } from '@assets/images/unSelectedGrayRadio';
import SelectedYellowRadio from '@assets/images/selectedYellowRadio';
import { pendingResultScoreCardProps } from '@screens/UserProfile/types';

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

  return (
    <TouchableOpacity
      disabled={true}
      style={[styles.addPlayerWrapper, addPlayerStyle]}
      activeOpacity={Opacity.opacity6}
      onPress={onPress}>
      <View style={styles.playerProfileWrapper}>
        <Image style={styles.playerProfileStyle} source={playerPicture} />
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
}: pendingResultScoreCardProps) => {
  const [openConfirmAlert, setOpenConfirmAlert] = useState<boolean>(false);
  const [openDeclineAlert, setOpenDeclineAlert] = useState<boolean>(false);

  // All static value will comes from API, So will change that while API integration
  let gameType = 'Doubles';

  return (
    <View style={[styles.cardContainer, styles.marginTopXL4]}>
      <View style={styles.mainScoreAbsoluteStyle}>
        <ScoreInput
          roundType={BracketBuilderEnum.SINGLE}
          value={'10'}
          onChangeValue={() => {}}
          maxScore={'12'}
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
          value={'12'}
          onChangeValue={() => {}}
          maxScore={'14'}
          maxLength={Length.length1}
          editable={false}
        />
      </View>
      <View style={styles.marginTopM4}>
        <View style={[styles.topRowContainer]}>
          <Text
            content={date}
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            color={Color.white}
          />
          <Text
            content={time}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            color={Color.white}
          />
        </View>
      </View>
      <Text
        content={location}
        fontFamily={Fonts.interRegular}
        fontSize={FontSizes.fontMedium1}
        color={Color.white}
      />

      <View style={[styles.rowContainer, styles.marginTopL2]}>
        <View style={styles.firstTeamWrapper}>
          <View>
            <AddPlayer
              playerName={team1[0]?.name}
              playerProfileUrl={''}
              disabled
              addPlayerStyle={[
                styles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  styles.singlePlayerMargin,
              ]}
            />
            <View style={styles.userStatusIcon}>
              <YellowCheckMark />
            </View>
          </View>

          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer playerProfileUrl={''} playerName={team1[1]?.name} />
          )}
        </View>

        <View style={styles.gameScoreWrapper}>
          {scores.map((scoreSet, index) => (
            <View
              key={index}
              style={[styles.multipleScoreBoxStyle, styles.marginBottomS4]}>
              <TouchableOpacity
                activeOpacity={Opacity.opacity8}
                disabled={true}>
                <ScoreInput
                  onChangeValue={() => {}}
                  roundType={BracketBuilderEnum.MULTIPLE}
                  value={scoreSet[0]?.toString()}
                  maxScore={'11'}
                  editable={false}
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
                  roundType={BracketBuilderEnum.MULTIPLE}
                  value={scoreSet[1]?.toString()}
                  maxScore={'11'}
                  editable={false}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.secondTeamWrapper}>
          <View>
            <AddPlayer
              playerName={team2[0]?.name}
              playerProfileUrl={''}
              addPlayerStyle={[
                styles.playerMarginStyle,
                gameType !== BracketFormatEnum.DOUBLES &&
                  styles.singlePlayerMargin,
              ]}
            />
            <View style={styles.userStatusIcon}>
              <RedDeclineIcon />
            </View>
          </View>
          {gameType === BracketFormatEnum.DOUBLES && (
            <AddPlayer playerProfileUrl={''} playerName={team2[1]?.name} />
          )}
        </View>
      </View>

      {myResponse == '' ? (
        <View style={[styles.btnContainer]}>
          <Button
            activeOpacity={Opacity.opacity7}
            onPress={() => setOpenDeclineAlert(true)}
            width={Percentages.percent45}
            title={'Buttons.DECLINE'}
            role={ButtonRole.primary}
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
        <View style={[styles.btnContainer]}>
          <TouchableOpacity style={styles.statusButtonView}>
            <UnSelectedGrayRadio />
            <Text
              fontSize={FontSizes.fontSmall2}
              style={styles.statusButtonText}
              content={'Buttons.DECLINE'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.statusButtonView, styles.statusSelectedButtonView]}>
            <SelectedYellowRadio />
            <Text
              fontSize={FontSizes.fontSmall2}
              style={styles.statusButtonText}
              content={'Buttons.CONFIRMED'}
            />
          </TouchableOpacity>
        </View>
      )}

      <CommonAlertModal
        isSheetVisible={openConfirmAlert}
        setSheetVisible={setOpenConfirmAlert}
        content={'Labels.brackets.confirmTheResults'}
        onPressFilledButton={() => setOpenConfirmAlert(false)}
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
        onPressFilledButton={() => setOpenDeclineAlert(false)}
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
