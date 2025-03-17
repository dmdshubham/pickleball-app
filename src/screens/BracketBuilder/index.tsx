import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native-gesture-handler';
import Card from '@components/BracketBuilder/UI/PickupPickleball/card';
import ScheduleGameCard from '@components/BracketBuilder/UI/SchedulePickupGame/card';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import {
  Color,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  ToastEnumType,
} from '@constants/common';
import { getGreeting, rw } from '@utils/commonUtils';
import { BracketBuilderEnum, BracketFormatEnum } from '@enums/ENUM';
import * as screens from '@constants/screens';
import {
  pickupPickleball,
  schedulePickupGames,
  recordGameFormats,
  iconMapForPickupGame,
} from '../../data/DummyDataList';
import { bracketBuilderStyles } from './styles';
import { navigate } from '@utils/navUtils';
import { PickupCardItemProps, PickupGameFormatListProps } from './types';
import { CrossIcon, PickupPickleball } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { ANIMATION_TYPE } from '@constants/enum';
import useGetGameFormatList from '@redux/hooks/useGetGameFormatList';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { ShowGlobalToast } from '@utils/toastProvider';

const BracketBuilder = () => {
  const [isPopupVisible, setIsPopupVisible] = useState<boolean>(false);
  const [optionType, setOptionType] = useState<string>('');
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
        listformatData.current = recordGameFormats;
        setOptionType(BracketBuilderEnum.RECORD_A_GAME);
        setIsPopupVisible(true);
        break;
      case BracketBuilderEnum.CREATE_AND_PLAY:
        listformatData.current = schedulePickupGames;
        setOptionType(BracketBuilderEnum.CREATE_AND_PLAY);
        setIsPopupVisible(false);
        ShowGlobalToast('Labels.brackets.comingSoon', ToastEnumType.info);
        break;
      case BracketBuilderEnum.SCHEDULE_PICKUP_GAME:
        //TODO : This is required for now until API not giving us proper response.
        listformatData.current = pickupGameFormat;
        // listformatData.current = schedulePickupGames;
        setOptionType(BracketBuilderEnum.SCHEDULE_PICKUP_GAME);
        setIsPopupVisible(true);
        break;
      default:
        break;
    }
  };

  const popupListHeaderComponent = () => {
    return (
      <View style={bracketBuilderStyles.listHeaderContainerStyle}>
        <Text
          color={Color.white}
          fontSize={FontSizes.fontLarge2}
          fontFamily={Fonts.workSansMedium}
          content="Labels.brackets.selectFormat"
        />
        <TouchableOpacity
          style={bracketBuilderStyles.popupHeaderCrossIcon}
          activeOpacity={Opacity.opacity7}
          onPress={() => setIsPopupVisible(false)}>
          <CrossIcon
            color={Color.arcticLime}
            height={rw(IconSize.large4)}
            width={rw(IconSize.large4)}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const _handleCreateAndPlay = (val: string) => {
    switch (val) {
      case BracketFormatEnum.SCRAMBLE:
        navigate(screens.CREATE_AND_PLAY, {
          titleName: BracketFormatEnum.SCRAMBLE,
        });
        setIsPopupVisible(false);
        break;
      case BracketFormatEnum.ROUND_ROBIN:
        navigate(screens.CREATE_AND_PLAY, {
          titleName: BracketFormatEnum.ROUND_ROBIN,
        });
        setIsPopupVisible(false);
        break;
      case BracketFormatEnum.KING_OF_THE_COURT:
        navigate(screens.CREATE_AND_PLAY, {
          titleName: BracketFormatEnum.KING_OF_THE_COURT,
        });
        setIsPopupVisible(false);
        break;
      case BracketFormatEnum.DUPR_RATING_SESSION:
        navigate(screens.CREATE_AND_PLAY, {
          titleName: BracketFormatEnum.DUPR_RATING_SESSION,
        });
        setIsPopupVisible(false);
        break;
      default:
        break;
    }
  };
  const _handleRecordGameOptions = (val: String) => {
    navigate(screens.RECORD_GAME_SCREEN, {
      titleName: val,
    });
    setIsPopupVisible(false);
  };
  const __handleSchedulePickupOptions = (val: string, id: number | string) => {
    switch (val) {
      case BracketFormatEnum.SCRAMBLE:
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: id,
          routeFrom: screens.BRACKET_BUILDER,
        });
        setIsPopupVisible(false);
        break;
      case BracketFormatEnum.ROUND_ROBIN:
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: id,
          routeFrom: screens.BRACKET_BUILDER,
        });
        setIsPopupVisible(false);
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
              content={getGreeting()}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontLarge6}
              color={Color.white}
            />
            <Text
              content={`${userData?.first_name}!`}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontLarge6}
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
      <CustomBottomSheet
        animationType={ANIMATION_TYPE.SLIDE}
        visible={isPopupVisible}
        containerStyle={bracketBuilderStyles.popupLitContainerStyle}
        onClose={() => setIsPopupVisible(false)}>
        <CommonSafeAreaView style={globalStyles.flex1}>
          <View style={globalStyles.flex1}>
            {popupListHeaderComponent()}
            <FlatList
              showsVerticalScrollIndicator={false}
              data={listformatData.current}
              renderItem={({ item }) => (
                <View style={bracketBuilderStyles.renderItemStyle}>
                  <Card
                    data={item}
                    handlePress={() => {
                      if (optionType === BracketBuilderEnum.CREATE_AND_PLAY) {
                        _handleCreateAndPlay(item.title);
                      } else if (
                        optionType === BracketBuilderEnum.RECORD_A_GAME
                      ) {
                        _handleRecordGameOptions(item.title);
                      } else {
                        __handleSchedulePickupOptions(item.title, item.id);
                      }
                    }}
                  />
                </View>
              )}
              keyExtractor={(_, index) => index?.toString()}
              ItemSeparatorComponent={() => (
                <View style={bracketBuilderStyles.saperatorHeight} />
              )}
            />
          </View>
        </CommonSafeAreaView>
      </CustomBottomSheet>
    </CommonSafeAreaView>
  );
};

export default BracketBuilder;
