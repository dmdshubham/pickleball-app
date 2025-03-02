import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  TouchableOpacity,
  View,
} from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  Fonts,
  FontSizes,
  IconSize,
  Length,
  Opacity,
  Percentages,
} from '@constants/common';
import Button from '@components/Button';
import { CrossIcon, PlusBlack } from '@assets/images';
import { isiOS } from '@constants/platform';
import globalStyles from '@styles/globalStyles';
import { BehaviourType, BracketFormatEnum } from '@enums/ENUM';
import CommonAlertModal from '@components/CommonAlertModal';
import Draggable from '@components/Draggeble';
import { formatNumber, rf, rw } from '@utils/commonUtils';
import {
  AlertModalDataTypes,
  FriendsDataPropType,
  swapPlayersData,
} from '../types';
import { IDraggablePosition } from '../../../types/common';
import EditableScoreCard from '../components/EditableScoreCard';
import {
  recordYourGameStyles,
  createAndPlayStyles,
  editableScoreCardStyles,
} from '../styles';
import { friendList, playersListData } from '../../../data/DummyDataList';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../types/navigationTypes';
import PlayerSearchModal from '../components/PlayerSearchModal';
import PlayerStatusBadge from '../components/PlayerStatusBadge';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';

type RecordYourGameRouteProps = RouteProp<RootStackParamList, 'RecordYourGame'>;

const RecordYourGames = () => {
  const route = useRoute<RecordYourGameRouteProps>();

  const [showAddMatchAlert, setShowAddMatchAlert] = useState<boolean>(false);
  const [alertModalData, setAlertModalData] = useState<AlertModalDataTypes>({
    filledButtonText: '',
    alertTitle: '',
    TransparentButtonText: '',
    hideTitleText: false,
  });
  const [buttonTitle, setButtonTitle] = useState<string>('');

  const [showPlayerList, setShowPlayerList] = useState<boolean>(false);
  const [subPlayerDetails, setSubPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >();
  const [newPlayerDetails, setNewPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >();
  const [data, setData] = useState<swapPlayersData[]>(playersListData);
  const [alertChildrenType, setAlertChildrenType] = useState<string>('');

  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF ADD A MATCH BUTTON
  const _handleAddMatchButton = () => {
    setButtonTitle(BracketFormatEnum.ADD_A_MATCH);
    setShowAddMatchAlert(true);
    setAlertModalData({
      ...alertModalData,
      filledButtonText: 'Buttons.USE_THE_SAME_PLAYERS',
      alertTitle: 'Labels.brackets.whatWouldYouLike',
      TransparentButtonText: 'Buttons.PICK_NEW_PLAYERS',
      hideTitleText: false,
      buttonDirection: FlexDirection.column,
    });
  };
  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF FILLED BUTTON OF ALERT MODAL BASED ON THE TITLE OF THE BUTTON
  const _handlePressFilledButton = () => {
    if (buttonTitle === BracketFormatEnum.ADD_A_MATCH) {
      if (route.params.recordGameType !== BracketFormatEnum.DOUBLES) {
        // TODO :  Need to add a match card with the same players with here need to add the logic for that once api is completed.
        setShowAddMatchAlert(false);
      } else {
        setAlertModalData({
          ...alertModalData,
          filledButtonText: 'Buttons.DONE',
          alertTitle: '',
          TransparentButtonText: '',
          hideTitleText: true,
          buttonDirection: FlexDirection.row,
        });
        setButtonTitle(BracketFormatEnum.DONE);
        setAlertChildrenType(BracketFormatEnum.DRAG_PLAYER_COMPONENT);
      }
    } else if (buttonTitle === BracketFormatEnum.DONE) {
      setShowAddMatchAlert(false);
    } else if (buttonTitle === BracketFormatEnum.CONTINUE) {
      setShowAddMatchAlert(false);
    }
  };
  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF TRANSPARENT BUTTON OF ALERT MODAL BASED ON THE TITLE OF THE BUTTON
  const _handlePressTransparentButton = () => {
    setShowAddMatchAlert(false);
  };
  const _handleDeleteMatchCard = () => {
    setShowAddMatchAlert(true);
    setAlertModalData({
      ...alertModalData,
      filledButtonText: '',
      alertTitle: 'Labels.brackets.deleteThisMatchDes',
      TransparentButtonText: '',
      hideTitleText: false,
      buttonDirection: FlexDirection.row,
    });
    setButtonTitle(BracketFormatEnum.CONTINUE);
  };
  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF SEARCHED PLAYER CLCK.
  const _handleSelectPlayer = (val: FriendsDataPropType) => {
    if (subPlayerDetails) {
      setShowPlayerList(false);
      setShowAddMatchAlert(true);
      setButtonTitle(BracketFormatEnum.CONTINUE);
      setAlertChildrenType(BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT);
      setAlertModalData({
        ...alertModalData,
        filledButtonText: 'Buttons.CONTINUE',
        alertTitle: '',
        TransparentButtonText: '',
        hideTitleText: true,
        buttonDirection: FlexDirection.row,
      });
      setNewPlayerDetails(val);
    } else {
      setNewPlayerDetails(val);
      setShowPlayerList(false);
    }
  };

  const DragAndDropPlayerComponent = () => {
    const [movingDraggable, setMovingDraggable] =
      useState<IDraggablePosition>(null);
    const [releaseDraggable, setReleaseDraggable] =
      useState<IDraggablePosition>(null);

    useEffect(() => {
      setMovingDraggable(null);
      setReleaseDraggable(null);
      return () => {};
    }, [JSON.stringify(data)]);
    // TODO: FUNCTION TO MOVE THE  DRAG PLAYER
    const onMovingDraggable = (movingDraggableP: IDraggablePosition) => {
      setMovingDraggable(movingDraggableP);
    };
    // TODO: FUNCTION WHEN WE RELEASE THE DRAGGABLE PLAYER
    const onReleaseDraggable = (releaseDraggableP: IDraggablePosition) => {
      setMovingDraggable(null);
      setReleaseDraggable(releaseDraggableP);
    };
    // TODO: REQUIRED FOR SWAPPING THE PLAYER WHILE DRAG AND DROP
    const swap = (index1: number, index2: number) => {
      var arr = [...data];
      var temp = arr[index1];
      arr[index1] = arr[index2];
      arr[index2] = temp;
      setData(arr);
    };

    return (
      <View>
        <Text
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.dragPlayersToMove"
        />
        <View style={recordYourGameStyles.dragViewContainer}>
          {data.map((item, index) => (
            <Draggable
              key={index}
              index={index}
              movingDraggable={movingDraggable}
              onMovingDraggable={onMovingDraggable}
              releaseDraggable={releaseDraggable}
              onReleaseDraggable={onReleaseDraggable}
              swap={swap}
              isDragItem={item.fixed}
              renderChild={isMovedOver => (
                <View
                  style={[
                    recordYourGameStyles.playerDragCard,
                    item.fixed && recordYourGameStyles.fixedPlayerCard,
                    isMovedOver &&
                      !item.fixed &&
                      recordYourGameStyles.moveOverCard,
                  ]}>
                  {!item.fixed ? (
                    <View style={editableScoreCardStyles.dottedCircleWrapper}>
                      {Array.from({ length: Length.length8 }).map(
                        (item, index) => (
                          <View
                            key={index}
                            style={editableScoreCardStyles.dottedLines}
                          />
                        ),
                      )}
                    </View>
                  ) : null}
                  <View
                    style={editableScoreCardStyles.playerProfileAndTexrStyle}>
                    <Image
                      source={{ uri: item.image }}
                      style={editableScoreCardStyles.playerProfileStyle}
                    />
                    <Text
                      numberOfLines={CountInt.count2}
                      fontSize={rf(FontSizes.fontSmall2)}
                      style={recordYourGameStyles.playerNameText}
                      content={item.name}
                    />
                  </View>
                </View>
              )}
            />
          ))}
        </View>
      </View>
    );
  };

  const SubstitutePlayerComponent = () => {
    return (
      <View>
        <PlayerStatusBadge
          profileUrl={subPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          subTitle={subPlayerDetails?.last_name ?? ''}
          title={subPlayerDetails?.first_name ?? ''}
          buttonTitle="Labels.brackets.out"
        />
        <Text
          fontSize={rf(FontSizes.fontMedium5)}
          style={createAndPlayStyles.willBeReplacedText}
          content={'Labels.brackets.willBeReplacedBy'}
        />
        <PlayerStatusBadge
          profileUrl={newPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          subTitle={'US UT, ' + formatNumber(newPlayerDetails?.phone ?? '')}
          title={
            newPlayerDetails?.first_name ??
            'Labels.brackets.unnamedSubstitution'
          }
          buttonTitle="Labels.brackets.in"
          backgroundColor={Color.dimGray}
          isBlankSubstitution={!newPlayerDetails}
        />
      </View>
    );
  };

  const renderCommonAlertChildren = (childrenType: string) => {
    switch (childrenType) {
      case BracketFormatEnum.DRAG_PLAYER_COMPONENT:
        return <DragAndDropPlayerComponent />;
      case BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT:
        return <SubstitutePlayerComponent />;
      default:
        return null;
    }
  };
  const _handleBlankSubstitution = () => {
    setShowPlayerList(false);
    setShowAddMatchAlert(true);
    setButtonTitle(BracketFormatEnum.CONTINUE);
    setAlertChildrenType(BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT);
    setAlertModalData({
      ...alertModalData,
      filledButtonText: 'Buttons.CONTINUE',
      alertTitle: '',
      TransparentButtonText: '',
      hideTitleText: true,
      buttonDirection: FlexDirection.row,
    });
    setNewPlayerDetails(undefined);
  };

  return (
    <CommonSafeAreaView style={createAndPlayStyles.safeArea}>
      <KeyboardAvoidingView
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}
        style={globalStyles.flex1}>
        <View style={recordYourGameStyles.container}>
          <TouchableOpacity
            style={recordYourGameStyles.crossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => navigate(screens.BRACKET_PICKUP_PICKLEBALL)}>
            <CrossIcon
              height={rw(IconSize.large4)}
              width={rw(IconSize.large4)}
            />
          </TouchableOpacity>
          <Text
            fontSize={FontSizes.fontLarge6}
            fontFamily={Fonts.workSansMedium}
            content="Labels.brackets.recordYourGames"
            style={recordYourGameStyles.recordYourGamesText}
          />
          <Button
            role={ButtonRole.primary}
            activeOpacity={Opacity.opacity5}
            width={Percentages.hundred}
            onPress={_handleAddMatchButton}
            title="Buttons.ADD_A_MATCH"
            rightImageComponent={<PlusBlack />}
            titleStyle={recordYourGameStyles.addMatchButtonTextStyle}
            style={recordYourGameStyles.addMatchButton}
          />
          {/* TODO: THIS IS THE FLATLIST TO RENDER THE GAME SCORE CARD IT IS STATIC NOW WILL MAKE IT DYNAMIC WITH API */}
          <FlatList
            data={Array.from({ length: Length.length2 })}
            contentContainerStyle={recordYourGameStyles.scoreCardListContainer}
            renderItem={({ index }) => (
              <EditableScoreCard
                topLeftText={`Record game ${index + 1}`}
                scoreError={false}
                gameType={route.params.recordGameType}
                onPressDelete={_handleDeleteMatchCard}
                firstPlayerInfo={{
                  name:
                    friendList[CountInt.count1].first_name +
                    ' ' +
                    friendList[CountInt.count1].last_name,
                  profile: friendList[CountInt.count1].profile_image,
                  country: 'India',
                  uuid: 'uniqueuid3u213u402u34uh123w',
                }}
                addSecondPlayer={() => {
                  setShowPlayerList(true);
                  setSubPlayerDetails(undefined);
                }}
                addFourthPlayer={() => {
                  setShowPlayerList(true);
                  setSubPlayerDetails(undefined);
                }}
                addThirdPlayer={() => {
                  setShowPlayerList(true);
                  setSubPlayerDetails(friendList[CountInt.count1]);
                }}
                roundScores={{
                  team_one_game_1_score: 20,
                  team_one_game_2_score: 0,
                  team_one_game_3_score: 0,
                  team_one_game_4_score: 0,
                  team_one_game_5_score: 0,
                  team_two_game_1_score: 8,
                  team_two_game_2_score: 0,
                  team_two_game_3_score: 0,
                  team_two_game_4_score: 0,
                  team_two_game_5_score: 0,
                }}
                disabledPlayerButton={false}
                scoreEditable={false}
              />
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
        <Button
          title="Buttons.COMPLETE_ALL_MATCHES"
          role={ButtonRole.primary}
          onPress={() => {}}
          style={recordYourGameStyles.completeAllMatchesButton}
          width={Percentages.percent90}
        />
      </KeyboardAvoidingView>
      {/* TODO: COMMON ALERT MODAL BASED ON THE CONDITION LIKE - "DELETE", DRAG PLAYER OR SUBS PLAYER */}
      <CommonAlertModal
        content={alertModalData.alertTitle}
        setSheetVisible={() => setShowAddMatchAlert(false)}
        isSheetVisible={showAddMatchAlert}
        showBlurBackground
        buttonDirection={alertModalData.buttonDirection}
        onPressFilledButton={_handlePressFilledButton}
        onPressTransparentButton={_handlePressTransparentButton}
        filledButtonTitle={alertModalData.filledButtonText}
        hideTextContent={alertModalData.hideTitleText}
        transparentButtonTitle={alertModalData.TransparentButtonText}>
        {alertModalData.hideTitleText
          ? renderCommonAlertChildren(alertChildrenType)
          : null}
      </CommonAlertModal>
      <PlayerSearchModal
        onPressArrowLeft={() => setShowPlayerList(false)}
        onPressUser={val => _handleSelectPlayer(val)}
        isVisible={showPlayerList}
        isMultiSelect={false}
        data={friendList}
        subPlayerDetails={subPlayerDetails}
        onPressBlankSubstitution={_handleBlankSubstitution}
      />
    </CommonSafeAreaView>
  );
};

export default RecordYourGames;
