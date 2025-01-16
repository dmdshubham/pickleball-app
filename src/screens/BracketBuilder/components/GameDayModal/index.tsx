import React, { useState } from 'react';
import { FlatList, TouchableOpacity, View, ViewStyle } from 'react-native';
import moment from 'moment';
import { ANIMATION_TYPE } from '@constants/enum';
import CustomBottomSheet from '@components/CustomBottomSheet';
import {
  bracketBuilderStyles,
  gameDayPopupStyles,
} from '@screens/BracketBuilder/styles';
import {
  ArrowCircleLeft,
  ArrowCircleRight,
  CheckCircle,
  CrossIcon,
} from '@assets/images';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  Length,
  Opacity,
} from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import { SwitchHeaderButton } from '../SwitchHeaderButton';
import { BracketBuilderEnum } from '@enums/ENUM';

interface GameDayModalProps {
  isVisible: boolean;
  onRequestClose: () => void;
  data?: {
    date: string;
    isToday: boolean;
    time: string;
    isSelected: boolean;
  }[];
}
interface GameDayItemProps {
  item: {
    date: string;
    isToday: boolean;
    time: string;
    isSelected: boolean;
  };
}
interface PaginationItemProps {
  index: number;
}

const GameDayModal = ({
  isVisible,
  onRequestClose,
  data,
}: GameDayModalProps) => {
  const [selectedTab, setSelectedTab] = useState<string>(
    BracketBuilderEnum.UPCOMING,
  );
  const renderGameDayItem = ({ item }: GameDayItemProps) => {
    const isToday = item?.date === moment().format(DateFormat.ddd_MMM_DD);

    return (
      <View
        style={[
          gameDayPopupStyles.gameDatItemContainer,
          isToday && gameDayPopupStyles.todayGameDayStyle,
        ]}>
        <View style={gameDayPopupStyles.timeAndIconWrapper}>
          <Text
            style={gameDayPopupStyles.itemDateText}
            fontSize={rf(FontSizes.fontMedium1)}
            content={item.date}
          />
          {isToday ? (
            <>
              <Text
                style={gameDayPopupStyles.itemDateText}
                fontSize={rf(FontSizes.fontMedium1)}
                content={' - '}
              />
              <Text
                style={gameDayPopupStyles.itemDateText}
                fontSize={rf(FontSizes.fontMedium1)}
                content={'Labels.brackets.today'}
              />
            </>
          ) : null}
        </View>

        <View style={gameDayPopupStyles.timeAndIconWrapper}>
          {item?.isSelected ? (
            <CheckCircle
              pathStroke={isToday ? Color.iris : Color.white}
              rectFill={isToday ? Color.white : Color.iris}
              width={IconSize.large2}
              height={IconSize.large2}
            />
          ) : null}
          <Text
            style={gameDayPopupStyles.itemTimeText}
            fontSize={rf(FontSizes.fontMedium1)}
            content={item.time}
          />
        </View>
      </View>
    );
  };

  const ItemSeparatorConponent = ({ style }: { style?: ViewStyle }) => (
    <View style={[gameDayPopupStyles.itemSeparator, style]} />
  );

  const renderPaginationItem = ({ index }: PaginationItemProps) => {
    const isSelected = index + CountInt.count1 === CountInt.count3;
    return (
      <View
        style={[
          gameDayPopupStyles.paginationContainer,
          isSelected && gameDayPopupStyles.selectedPageNumberStyle,
        ]}>
        <Text
          style={gameDayPopupStyles.pageNumberText}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontSmall4}
          content={String(index + CountInt.count1)}
        />
      </View>
    );
  };

  return (
    <CustomBottomSheet
      showBlurBackground
      animationType={ANIMATION_TYPE.SLIDE}
      containerStyle={gameDayPopupStyles.container}
      onClose={onRequestClose}
      visible={isVisible}>
      <View style={bracketBuilderStyles.listHeaderContainerStyle}>
        <Text
          color={Color.white}
          fontSize={rf(FontSizes.fontLarge2)}
          content="Labels.brackets.gameDay"
        />
        <TouchableOpacity
          style={bracketBuilderStyles.popupHeaderCrossIcon}
          activeOpacity={Opacity.opacity7}
          onPress={onRequestClose}>
          <CrossIcon />
        </TouchableOpacity>
      </View>
      <View style={gameDayPopupStyles.childContainer}>
        <View style={gameDayPopupStyles.topButtonRowContainer}>
          <SwitchHeaderButton
            selected={selectedTab === BracketBuilderEnum.UPCOMING}
            title={'Buttons.UPCOMING'}
            onPress={() => setSelectedTab(BracketBuilderEnum.UPCOMING)}
            style={gameDayPopupStyles.upcomingButton}
          />
          <SwitchHeaderButton
            selected={selectedTab === BracketBuilderEnum.PAST}
            title={'Buttons.PAST'}
            onPress={() => setSelectedTab(BracketBuilderEnum.PAST)}
          />
        </View>
        <FlatList
          data={data}
          keyExtractor={(_, index) => index?.toString()}
          renderItem={renderGameDayItem}
          ItemSeparatorComponent={() => <ItemSeparatorConponent />}
        />
        <FlatList
          horizontal
          style={gameDayPopupStyles.horizontalListStyle}
          ItemSeparatorComponent={() => (
            <ItemSeparatorConponent
              style={gameDayPopupStyles.paginationItemSeparatorStyle}
            />
          )}
          data={Array.from({ length: Length.length5 })}
          keyExtractor={(_, index) => index?.toString()}
          renderItem={renderPaginationItem}
          ListHeaderComponent={() => (
            <TouchableOpacity
              style={gameDayPopupStyles.arrowLeftButton}
              activeOpacity={Opacity.opacity7}
              onPress={() => {}}>
              <ArrowCircleLeft
                height={rw(IconSize.iconSize36)}
                width={rw(IconSize.iconSize36)}
              />
            </TouchableOpacity>
          )}
          ListFooterComponent={() => (
            <TouchableOpacity
              style={gameDayPopupStyles.arrowRightButton}
              activeOpacity={Opacity.opacity7}
              onPress={() => {}}>
              <ArrowCircleRight
                height={rw(IconSize.iconSize36)}
                width={rw(IconSize.iconSize36)}
              />
            </TouchableOpacity>
          )}
        />
      </View>
    </CustomBottomSheet>
  );
};

export default GameDayModal;
