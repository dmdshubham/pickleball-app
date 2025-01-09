import React, { useEffect, useState } from 'react';
import { FlatList, Image, KeyboardAvoidingView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  FlexDirection,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Percentages,
} from '@constants/common';
import Button from '@components/Button';
import { PlusBlack } from '@assets/images';
import { isiOS } from '@constants/platform';
import globalStyles from '@styles/globalStyles';
import { BehaviourType, BracketFormatEnum } from '@enums/ENUM';
import CommonAlertModal from '@components/CommonAlertModal';
import Draggable from '@components/Draggeble';
import { rf } from '@utils/commonUtils';
import { AlertModalDataTypes } from '../types';
import { IDraggablePosition } from '../../../types/common';
import EditableScoreCard from '../components/EditableScoreCard';
import {
  recordYourGameStyles,
  createAndPlayStyles,
  editableScoreCardStyles,
} from '../styles';
import { playersListData } from '../../../data/DummyDataList';

const RecordYourGames = () => {
  const [showAddMatchAlert, setShowAddMatchAlert] = useState<boolean>(false);
  const [alertModalData, setAlertModalData] = useState<AlertModalDataTypes>({
    filledButtonText: '',
    alertTitle: '',
    TransparentButtonText: '',
    hideTitleText: false,
  });
  const [buttonTitle, setButtonTitle] = useState<string>('');
  const [movingDraggable, setMovingDraggable] =
    useState<IDraggablePosition>(null);
  const [releaseDraggable, setReleaseDraggable] =
    useState<IDraggablePosition>(null);

  const [data, setData] = useState(playersListData);

  useEffect(() => {
    setMovingDraggable(null);
    setReleaseDraggable(null);
    return () => {};
  }, [JSON.stringify(data)]);

  const onMovingDraggable = (movingDraggableP: IDraggablePosition) => {
    setMovingDraggable(movingDraggableP);
  };

  const onReleaseDraggable = (releaseDraggableP: IDraggablePosition) => {
    setMovingDraggable(null);
    setReleaseDraggable(releaseDraggableP);
  };

  const swap = (index1: number, index2: number) => {
    var arr = [...data];
    var temp = arr[index1];
    arr[index1] = arr[index2];
    arr[index2] = temp;
    setData(arr);
  };

  const _handleAddMatchButton = () => {
    setShowAddMatchAlert(true);
    setAlertModalData({
      ...alertModalData,
      filledButtonText: 'Buttons.USE_THE_SAME_PLAYERS',
      alertTitle: 'Labels.brackets.whatWouldYouLike',
      TransparentButtonText: 'Buttons.PICK_NEW_PLAYERS',
      hideTitleText: false,
      buttonDirection: FlexDirection.column,
    });
    setButtonTitle(BracketFormatEnum.ADD_A_MATCH);
  };

  const _handlePressFilledButton = () => {
    if (buttonTitle === BracketFormatEnum.ADD_A_MATCH) {
      setAlertModalData({
        ...alertModalData,
        filledButtonText: 'Buttons.DONE',
        alertTitle: '',
        TransparentButtonText: '',
        hideTitleText: true,
        buttonDirection: FlexDirection.row,
      });
      setButtonTitle(BracketFormatEnum.DONE);
    } else if (buttonTitle === BracketFormatEnum.DONE) {
      setShowAddMatchAlert(false);
    }
  };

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
    setButtonTitle(BracketFormatEnum.DELETE);
  };

  return (
    <CommonSafeAreaView style={createAndPlayStyles.safeArea}>
      <KeyboardAvoidingView
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}
        style={globalStyles.flex1}>
        <View style={recordYourGameStyles.container}>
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
          <FlatList
            data={Array.from({length:Length.length2})}
            renderItem={() => (
              <EditableScoreCard onPressDelete={_handleDeleteMatchCard} />
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </KeyboardAvoidingView>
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
        {alertModalData.hideTitleText ? (
          <>
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              content="Labels.brackets.dragPlayersToMove"
            />
            <View style={recordYourGameStyles.dragViewContainer}>
              {data.map((item, index) => {
                return (
                  <Draggable
                    key={index}
                    index={index}
                    movingDraggable={movingDraggable}
                    onMovingDraggable={onMovingDraggable}
                    releaseDraggable={releaseDraggable}
                    onReleaseDraggable={onReleaseDraggable}
                    swap={swap}
                    isDragItem={item.fixed}
                    renderChild={isMovedOver => {
                      return (
                        <View
                          style={[
                            recordYourGameStyles.playerDragCard,
                            item.fixed && recordYourGameStyles.fixedPlayerCard,
                            isMovedOver &&
                              !item.fixed &&
                              recordYourGameStyles.moveOverCard,
                          ]}>
                          {!item.fixed ? (
                            <View
                              style={
                                editableScoreCardStyles.dottedCircleWrapper
                              }>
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
                          <Image
                            source={{ uri: item.image }}
                            style={editableScoreCardStyles.playerProfileStyle}
                          />
                          <Text
                            fontSize={rf(FontSizes.fontSmall2)}
                            style={recordYourGameStyles.playerNameText}
                            content={item.name}
                          />
                        </View>
                      );
                    }}
                  />
                );
              })}
            </View>
          </>
        ) : null}
      </CommonAlertModal>
    </CommonSafeAreaView>
  );
};

export default RecordYourGames;
