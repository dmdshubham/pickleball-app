import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import moment from 'moment';
import { ANIMATION_TYPE } from '@constants/enum';
import {
  bracketBuilderStyles,
  gameCardStyles,
  gameDayPopupStyles,
} from '@screens/BracketBuilder/styles';
import {
  CheckCircle,
  CrossIcon,
  InvitedIcon,
  WaitingIcon,
} from '@assets/images';
import Text from '@components/Text';
import {
  Color,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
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
  onSelectGameDay?: (val: {
    uuid: string;
    start_time: string;
    user_status: string;
    status: string;
  }) => void;
}
interface GameDayItemProps {
  item: {
    uuid: string;
    start_time: string;
    user_status: string;
  };
}

const GameDayModal = ({
  isVisible,
  onRequestClose,
  data,
  onChangeTab,
  isShowTopTabs,
  headerTitle,
  onSelectGameDay,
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
      <TouchableOpacity
        style={[
          gameDayPopupStyles.gameDatItemContainer,
          isToday && gameDayPopupStyles.todayGameDayStyle,
        ]}
        onPress={() => onSelectGameDay && onSelectGameDay(item)}>
        <View style={gameDayPopupStyles.timeAndIconWrapper}>
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            content={gameDayDate}
          />
        </View>
        <View style={gameDayPopupStyles.gameTimeTextWrapper}>
          <Text
            style={gameDayPopupStyles.itemTimeText}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            content={gameTime}
          />
        </View>

        <View style={gameDayPopupStyles.iconWrapper}>
          {item?.user_status === UserStatus.ACCEPTED ? (
            <CheckCircle
              pathStroke={isToday ? Color.iris : Color.white}
              rectFill={isToday ? Color.white : Color.iris}
              width={IconSize.large2}
              height={IconSize.large2}
            />
          ) : item?.user_status === UserStatus.WAITING_LISTED ? (
            <WaitingIcon pathFill={isToday ? Color.white : Color.arcticLime} />
          ) : item?.user_status === UserStatus.PENDING ? (
            <InvitedIcon pathFill={isToday ? Color.white : Color.arcticLime} />
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  const ItemSeparatorComponent = ({ style }: { style?: ViewStyle }) => (
    <View style={[gameDayPopupStyles.itemSeparator, style]} />
  );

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
      </View>
    </ModalView>
  );
};

export default GameDayModal;
