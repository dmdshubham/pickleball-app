import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import { ButtonRole, Fonts, FontSizes, Percentages } from '@constants/common';
import Button from '@components/Button';
import { recordYourGameStyles, createAndPlayStyles } from '../styles';
import { PlusBlack } from '@assets/images';

const RecordYourGames = () => {
  const _handleAddMatchButton = () => {};
  return (
    <CommonSafeAreaView style={createAndPlayStyles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={recordYourGameStyles.container}>
          <Text
            fontSize={FontSizes.fontLarge6}
            fontFamily={Fonts.workSansMedium}
            content="Labels.brackets.recordYourGames"
            style={recordYourGameStyles.recordYourGamesText}
          />
          <Button
            role={ButtonRole.primary}
            width={Percentages.hundred}
            onPress={_handleAddMatchButton}
            title="Buttons.ADD_A_MATCH"
            rightImageComponent={<PlusBlack />}
            titleStyle={recordYourGameStyles.addMatchButtonTextStyle}
          />
        </View>
      </ScrollView>
    </CommonSafeAreaView>
  );
};

export default RecordYourGames;
