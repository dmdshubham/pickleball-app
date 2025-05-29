import { useState } from 'react';
import { FlatList, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { RouteProp, useRoute } from '@react-navigation/native';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { BracketBuilderEnum, BracketFormatEnum } from '@enums/ENUM';
import Card from '@components/BracketBuilder/UI/PickupPickleball/card';
import { RootStackParamList } from '../../../types/navigationTypes';
import { selectFormatStyles } from './styles';
import ComingSoonModal from '@components/ComingSoonModal';
import { CountInt } from '@constants/common';

type SelectFormatRoutProps = RouteProp<RootStackParamList, 'SelectFormat'>;

const SelectFormat = () => {
  const route = useRoute<SelectFormatRoutProps>();
  const { pickupGameOption, listFormatData } = route.params;
  const [showComingSoonModal, setShowComingSoonModal] =
    useState<boolean>(false);

  const _handleCreateAndPlay = (val: string, id: number | string) => {
    switch (val) {
      case BracketFormatEnum.SCRAMBLE:
        navigate(screens.CREATE_AND_PLAY, {
          gameFormatId: id,
          bracket_format_id: CountInt.count4,
        });
        break;
      case BracketFormatEnum.ROUND_ROBIN:
        navigate(screens.CREATE_AND_PLAY, {
          gameFormatId: id,
          bracket_format_id: CountInt.count4,
        });
        break;
      case BracketFormatEnum.KING_OF_THE_COURT:
        // setShowComingSoonModal(true);
        navigate(screens.CREATE_AND_PLAY, {
          gameFormatId: id,
          bracket_format_id: CountInt.count8,
        });
        break;
      case BracketFormatEnum.DUPR_RATING_SESSION:
        // setShowComingSoonModal(true);
        navigate(screens.CREATE_AND_PLAY, {
          gameFormatId: id,
          bracket_format_id: CountInt.count9,
        });
        break;
      case BracketFormatEnum.TEAM:
        setShowComingSoonModal(true);
        break;
      case BracketFormatEnum.SINGLE_ELIMINATION:
        setShowComingSoonModal(true);
        break;
      case BracketFormatEnum.DOUBLE_ELIMINATION:
        setShowComingSoonModal(true);
        break;
      default:
        break;
    }
  };
  const _handleRecordGameOptions = (val: string, formatId: number) => {
    navigate(screens.RECORD_GAME_SCREEN, {
      titleName: val,
      gameFormatId: formatId,
    });
  };

  const __handleSchedulePickupOptions = (val: string, id: number | string) => {
    switch (val) {
      case BracketFormatEnum.SCRAMBLE:
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: id,
          routeFrom: screens.BRACKET_BUILDER,
          bracket_format_id: CountInt.count4,
        });
        break;
      case BracketFormatEnum.ROUND_ROBIN:
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: id,
          routeFrom: screens.BRACKET_BUILDER,
          bracket_format_id: CountInt.count4,
        });
        break;
      case BracketFormatEnum.KING_OF_THE_COURT:
        // setShowComingSoonModal(true);
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: id,
          routeFrom: screens.BRACKET_BUILDER,
          bracket_format_id: CountInt.count8,
        });
        break;
      case BracketFormatEnum.DUPR_RATING_SESSION:
        // setShowComingSoonModal(true);
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: id,
          routeFrom: screens.BRACKET_BUILDER,
          bracket_format_id: CountInt.count9,
        });
        break;
      case BracketFormatEnum.TEAM:
        setShowComingSoonModal(true);
        break;
      case BracketFormatEnum.SINGLE_ELIMINATION:
        setShowComingSoonModal(true);
        break;
      case BracketFormatEnum.DOUBLE_ELIMINATION:
        setShowComingSoonModal(true);
        break;
      default:
        break;
    }
  };
  return (
    <CommonSafeAreaView style={selectFormatStyles.safeAreaContainer}>
      <Header
        containerStyle={selectFormatStyles.headerContainerStyle}
        titleStyle={selectFormatStyles.headerTitleStyle}
        goBack={goBack}
        title={'Buttons.BACK'}
      />
      <View style={selectFormatStyles.parentContainer}>
        <FlatList
          contentContainerStyle={selectFormatStyles.formatsListStyle}
          showsVerticalScrollIndicator={false}
          data={listFormatData}
          renderItem={({ item }) => (
            <View style={selectFormatStyles.renderItemStyle}>
              <Card
                data={item}
                handlePress={() => {
                  if (pickupGameOption === BracketBuilderEnum.CREATE_AND_PLAY) {
                    _handleCreateAndPlay(item.title, item.id);
                  } else if (
                    pickupGameOption === BracketBuilderEnum.RECORD_A_GAME
                  ) {
                    _handleRecordGameOptions(item?.title, item?.format_id);
                  } else {
                    __handleSchedulePickupOptions(item.title, item.id);
                  }
                }}
              />
            </View>
          )}
          keyExtractor={(_, index) => index?.toString()}
          ItemSeparatorComponent={() => (
            <View style={selectFormatStyles.separatorHeight} />
          )}
        />
      </View>
      <ComingSoonModal
        onRequestClose={() => setShowComingSoonModal(false)}
        visible={showComingSoonModal}
      />
    </CommonSafeAreaView>
  );
};

export default SelectFormat;
