import React, { useState } from 'react';
import { View } from 'react-native';

import Button from '@components/Button';
import {
  ButtonRole,
  FlexDirection,
  Opacity,
  Percentages
} from '@constants/common';
import CommonAlertModal from '@components/CommonAlertModal';
import { leaderBoardStyles } from '../styles';
import LeaderBoardTable from '../components/LeaderBoardTable';
import { playerData } from '../../../data/DummyDataList';

const LeaderBoard = () => {
  const [showCompleteGameModal, setShowCompleteGameModal] =
    useState<boolean>(false);
  const [showConfirmationGameModal, setShowConfirmationModal] =
    useState<boolean>(false);
  return (
    <View style={leaderBoardStyles.container}>
      <LeaderBoardTable
        isDoubleTables={true}
        poolTitle="Pool 1" // TODO: THIS POOL TITLE WILL BE COMING FROM API SO KEEP THIS AS STATIC AS OF NOW.
        data={playerData}
      />
      <Button
        style={leaderBoardStyles.completeButtonStyle}
        activeOpacity={Opacity.opacity7}
        onPress={() => setShowCompleteGameModal(true)}
        width={Percentages.percent90}
        role={ButtonRole.primary}
        title="Buttons.COMPLETE"
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showCompleteGameModal}
        setSheetVisible={setShowCompleteGameModal}
        content={'Labels.brackets.whatWouldYouLike'}
        onPressFilledButton={() => {
          setShowConfirmationModal(true);
          setShowCompleteGameModal(false);
        }}
        filledButtonTitle={'Labels.brackets.completeGameDay'}
        buttonDirection={FlexDirection.column}
        hideTransparentButton
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showConfirmationGameModal}
        setSheetVisible={setShowConfirmationModal}
        content={'Labels.brackets.allMatchedMarkedAsCompleted'}
        onPressFilledButton={() => {
          setShowConfirmationModal(false);
        }}
        onPressTransparentButton={() => setShowConfirmationModal(false)}
      />
    </View>
  );
};

export default LeaderBoard;
