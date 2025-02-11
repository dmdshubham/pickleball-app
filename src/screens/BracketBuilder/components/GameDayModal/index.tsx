import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import moment from 'moment';
import { ANIMATION_TYPE } from '@constants/enum';
import CustomBottomSheet from '@components/CustomBottomSheet';
import {
  bracketBuilderStyles,
  gameCardStyles,
  gameDayPopupStyles,
} from '@screens/BracketBuilder/styles';
import {
  ArrowCircleLeft,
  ArrowCircleRight,
  CheckCircle,
  CrossIcon,
  InvitedIcon,
  WaitingIcon,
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
import { BracketBuilderEnum, UserStatus } from '@enums/ENUM';
import ModalView from '@components/ModalView';
import { FlatList } from 'react-native-gesture-handler';

interface GameDayModalProps {
  isVisible: boolean;
  onRequestClose: () => void;
  data?: {
    uuid: string;
    start_time: string;
    user_status: string;
  }[];
  onChangeTab: (val: string) => void;
  isShowTopTabs?: boolean;
  headerTitle?: string;
}
interface GameDayItemProps {
  item: {
    uuid: string;
    start_time: string;
    user_status: string;
  };
}
interface PaginationItemProps {
  index: number;
}

const GameDayModal = ({
  isVisible,
  onRequestClose,
  data,
  onChangeTab,
  isShowTopTabs,
  headerTitle,
}: GameDayModalProps) => {
  const [selectedTab, setSelectedTab] = useState<string>(
    BracketBuilderEnum.UPCOMING,
  );

  useEffect(() => {
    if (isShowTopTabs && onChangeTab && selectedTab) {
      onChangeTab(selectedTab);
    }
  }, [selectedTab, isShowTopTabs]);

  const renderGameDayItem = ({ item }: GameDayItemProps) => {
    const gameDayDate = moment(item?.start_time).format(DateFormat.ddd_MMM_DD);
    const isToday = gameDayDate === moment().format(DateFormat.ddd_MMM_DD);
    const gameTime = moment(item?.start_time).format(DateFormat.HH_MM_A);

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
            content={gameDayDate}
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
          {item?.user_status === UserStatus.ACCEPTED ? (
            <CheckCircle
              pathStroke={isToday ? Color.iris : Color.white}
              rectFill={isToday ? Color.white : Color.iris}
              width={IconSize.large2}
              height={IconSize.large2}
            />
          ) : item?.user_status === UserStatus.WAITING_LISTED ? (
            <WaitingIcon />
          ) : item?.user_status === UserStatus.PENDING ? (
            <InvitedIcon />
          ) : null}
          <Text
            style={gameDayPopupStyles.itemTimeText}
            fontSize={rf(FontSizes.fontMedium1)}
            content={gameTime}
          />
        </View>
      </View>
    );
  };

  const ItemSeparatorComponent = ({ style }: { style?: ViewStyle }) => (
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

  const gameDayEmptyList = () => {
    return (
      <View style={gameCardStyles.listEmptyContainer}>
        <Text
          style={bracketBuilderStyles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesDayToShowYet"
        />
      </View>
    );
  };

  return (
    <ModalView
      showBlurBackground
      animationType={ANIMATION_TYPE.SLIDE}
      style={gameDayPopupStyles.container}
      containerStyle={gameDayPopupStyles.modalParentContainer}
      onRequestClose={onRequestClose}
      visible={isVisible}>
      <View style={bracketBuilderStyles.listHeaderContainerStyle}>
        <Text
          color={Color.white}
          fontSize={rf(FontSizes.fontLarge2)}
          content={headerTitle ?? ''}
        />
        <TouchableOpacity
          style={bracketBuilderStyles.popupHeaderCrossIcon}
          activeOpacity={Opacity.opacity7}
          onPress={onRequestClose}>
          <CrossIcon
            width={rw(IconSize.large3)}
            height={rw(IconSize.large3)}
            color={Color.arcticLime}
          />
        </TouchableOpacity>
      </View>
      <View style={gameDayPopupStyles.childContainer}>
        {isShowTopTabs ? (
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
        ) : null}
        <View style={gameDayPopupStyles.gameDayListWrapper}>
        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={(_, index) => index?.toString()}
          renderItem={renderGameDayItem}
          ItemSeparatorComponent={() => <ItemSeparatorComponent />}
          ListEmptyComponent={gameDayEmptyList}
        />
        </View>
        {/* TODO: COMMENTED AS OF NOW THIS NEED TO BE CHECKED WITH BE FOR THE FUNCTIONALITY OF THIS AND ALSO WITH THE NICK  */}
        {/* {isShowTopTabs && data && data?.length > Length.length10 ? (
          <View>
            <FlatList
              horizontal
              style={gameDayPopupStyles.horizontalListStyle}
              ItemSeparatorComponent={() => (
                <ItemSeparatorComponent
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
        ) : null} */}
      </View>
    </ModalView>
  );
};

export default GameDayModal;
