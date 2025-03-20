import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native-gesture-handler';
import Card from '@components/BracketBuilder/UI/PickupPickleball/card';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, ToastEnumType } from '@constants/common';
import { getGreeting } from '@utils/commonUtils';
import { BracketBuilderEnum } from '@enums/ENUM';
import * as screens from '@constants/screens';
import {
  pickupPickleball,
  // schedulePickupGames,
  // recordGameFormats,
  iconMapForPickupGame,
} from '../../data/DummyDataList';
import { bracketBuilderStyles } from './styles';
import { navigate } from '@utils/navUtils';
import { PickupCardItemProps, PickupGameFormatListProps } from './types';
import { PickupPickleball } from '@assets/images';
import useGetGameFormatList from '@redux/hooks/useGetGameFormatList';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { ShowGlobalToast } from '@utils/toastProvider';

const BracketBuilder = () => {
  const [pickupGameFormat, setPickupGameFormat] = useState([]);
  const { t } = useTranslation();
  const listformatData = useRef<PickupGameFormatListProps[]>();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  //TODO : Game format list is now dynamic from this API
  const { pickupGameFormatList, loading, error, getPickupGameFormatList } =
    useGetGameFormatList();

  useEffect(() => {
    getPickupGameFormatList();
  }, []);

  useEffect(() => {
    if (pickupGameFormatList) {
      const pickupGameFormatListWithIcons = pickupGameFormatList.map(game => ({
        ...game,
        CardIcon: iconMapForPickupGame[game.title] || null,
      }));
      setPickupGameFormat(pickupGameFormatListWithIcons);
    }
  }, [pickupGameFormatList]);

  const handlePress = (item: PickupCardItemProps) => {
    switch (item?.title) {
      case BracketBuilderEnum.MY_PICKUP_GAMES:
        navigate(screens.MY_GAMES);
        break;
      case BracketBuilderEnum.RECORD_A_GAME:
        //TODO: UNCOMMENT AFTER THE API IS READY FROM THE BE SIDE.
        // navigate(screens.SELECT_FORMAT, {
        //   pickupGameOption: BracketBuilderEnum.RECORD_A_GAME,
        //   listFormatData: recordGameFormats,
        // });
        ShowGlobalToast('Labels.brackets.comingSoon', ToastEnumType.info);
        break;
      case BracketBuilderEnum.CREATE_AND_PLAY:
        //TODO: UNCOMMENT AFTER THE API IS READY FROM THE BE SIDE.
        // navigate(screens.SELECT_FORMAT, {
        //   pickupGameOption: BracketBuilderEnum.CREATE_AND_PLAY,
        //   listFormatData: schedulePickupGames,
        // });
        ShowGlobalToast('Labels.brackets.comingSoon', ToastEnumType.info);
        break;
      case BracketBuilderEnum.SCHEDULE_PICKUP_GAME:
        navigate(screens.SELECT_FORMAT, {
          pickupGameOption: BracketBuilderEnum.SCHEDULE_PICKUP_GAME,
          listFormatData: pickupGameFormat,
        });
        break;
      case BracketBuilderEnum.SCHEDULE_TRAINING_SESSION:
        ShowGlobalToast('Labels.brackets.comingSoon', ToastEnumType.info);
        break;
      case BracketBuilderEnum.SEARCH_PUBLIC_GAME:
        ShowGlobalToast('Labels.brackets.comingSoon', ToastEnumType.info);
        break;
      default:
        break;
    }
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View style={bracketBuilderStyles.wrapper}>
        <View>
          <View style={bracketBuilderStyles.greetingContainer}>
            <Text
              content={`${getGreeting()},`}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge2}
              color={Color.white}
            />
            <Text
              content={`${userData?.first_name}!`}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge2}
              color={Color.white}
            />
          </View>
          <View style={bracketBuilderStyles.imageContainer}>
            <PickupPickleball />
          </View>
        </View>
        <FlatList
          contentContainerStyle={bracketBuilderStyles.cardContainerStyle}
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
    </CommonSafeAreaView>
  );
};

export default BracketBuilder;
