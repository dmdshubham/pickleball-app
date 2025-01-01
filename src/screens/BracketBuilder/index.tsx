import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import Card from '@components/BracketBuilder/UI/PickupPickleball/card';
import ScheduleGameCard from '@components/BracketBuilder/UI/SchedulePickupGame/card';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import { BracketBuilderEnum } from '@enums/ENUM';
import * as screens from '@constants/screens';

import {
  pickupPickleball,
  schedulePickupGames,
} from '../../data/DummyDataList';
import { bracketBuilderStyles } from './styles';
import { navigate } from '@utils/navUtils';
import { SCRAMBLE_BASICINFO } from '@constants/screens';
import { PickupCardItemProps } from './types';

const BracketBuilder = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const { t } = useTranslation();
  const handlePress = (item: PickupCardItemProps) => {
    switch (item?.title) {
      case BracketBuilderEnum.MY_GAMES:
        navigate(screens.MYGAMES);
        break;
      default:
        break;
    }
  };

  const handlePressItem = item => {
    setIsPopupVisible(false);
    if (item?.id == 1) {
      navigate(SCRAMBLE_BASICINFO);
    }
  };
  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View style={bracketBuilderStyles.wrapper}>
        <Text
          content={t('Labels.brackets.pickupPickleball')}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontLarge6)}
          color={Color.white}
          style={bracketBuilderStyles.featureText}
        />

        <FlatList
          showsVerticalScrollIndicator={false}
          data={pickupPickleball}
          renderItem={({ item }) => (
            <Card data={item} handlePress={() => handlePress(item)} />
          )}
          keyExtractor={(_, index) => index?.toString()}
          ItemSeparatorComponent={() => (
            <View style={bracketBuilderStyles.saperatorHeight} />
          )}
        />
      </View>
      <CustomBottomSheet
        visible={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}>
        <View style={bracketBuilderStyles.bottomsheetView}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={schedulePickupGames}
            renderItem={({ item }) => (
              <ScheduleGameCard
                data={item}
                handlePress={() => handlePressItem(item)}
              />
            )}
            keyExtractor={(_, index) => index?.toString()}
            ItemSeparatorComponent={() => (
              <View style={bracketBuilderStyles.saperatorHeight} />
            )}
          />
        </View>
      </CustomBottomSheet>
    </CommonSafeAreaView>
  );
};

export default BracketBuilder;
