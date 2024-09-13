import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
} from '@constants/common';
import { Labels } from '@constants/labels';
import { GameCardProps } from './types';
import SignUpModal from '@components/SignUpModal';
import GameCardHeader from './GameCardHeader';
import GameCardDetails from './GameCardDetails';

const GameCard = ({ item }: GameCardProps) => {
  const [showSignupModal, setShowSignupModal] = useState(false);

  return (
    <View style={styles.listMainView}>
      <GameCardHeader item={item} />
      <View style={styles.listFooterView}>
        <GameCardDetails item={item} />
        <View style={styles.buttonsView}>
          <Button
            width={Percentages.percent45}
            title={Labels.homeFeed.View}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
            onPress={() => {}}
          />
          <Button
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={Labels.homeFeed.Join}
            role={ButtonRole.primary}
            onPress={() => setShowSignupModal(true)}
          />
        </View>
        {showSignupModal ? (
          <SignUpModal
            handleClose={() => setShowSignupModal(false)}
            handleSignUp={() => {}}
          />
        ) : null}
      </View>
    </View>
  );
};

export default GameCard;
