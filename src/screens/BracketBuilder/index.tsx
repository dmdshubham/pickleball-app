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
import { PickupCardItemProps } from './types';
import { navigate } from '@utils/navUtils';

const BracketBuilder = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const { t } = useTranslation();
  const handlePress = (item: PickupCardItemProps) => {
    switch (item?.title) {
      case BracketBuilderEnum.MY_GAMES:
        navigate(screens.MYGAMES);
        break;
      case BracketBuilderEnum.SCHEDULE_PICKUP_GAME:
        setIsPopupVisible(true);
        break;
      default:
        break;
    }
  };

  const _handleSchedulePickup = (id: number) => {
    setIsPopupVisible(false);
    if (id == 1) {
      navigate(screens.SCRAMBLE_BASICINFO);
    } else if (id == 3) {
      navigate(screens.BRACKET_MATCH_LIST);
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
                handlePress={() => _handleSchedulePickup(item?.id)}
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
