import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import moment from 'moment';
import { DateData } from 'react-native-calendars';

import Text from '@components/Text';
import Header from '@components/Header';
import { BracketBuilderEnum } from '@enums/ENUM';
import { goBack } from '@utils/navUtils';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  Length,
  Opacity,
  Percentages,
} from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { rf } from '@utils/commonUtils';
import Button from '@components/Button';
import { CalendarImg } from '@assets/images';

import {
  MyGamesData,
  BracketsInviteData,
} from '../../../data/DummyDataList';
import { CellRendererProps, SwitchHeaderButtonProps } from '../types';
import { bracketBuilderStyles, gameCardStyles } from '../styles';
import BracketsInviteCard from '../components/InviteCard';
import GameCard from '../components/MyGameCard';
import CalendarDateSeleteModal from '@components/CalendarModal';

const SwitchHeaderButton = ({
  title,
  selected,
  count,
  onPress,
}: SwitchHeaderButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity7}
      onPress={onPress}
      style={[
        bracketBuilderStyles.switchButtonStyle,
        selected && bracketBuilderStyles.selectedTab,
      ]}>
      <Text style={bracketBuilderStyles.switchButtonTitle} content={title} />
      <View style={bracketBuilderStyles.countBackground}>
        <Text content={String(count)} style={bracketBuilderStyles.countText} />
      </View>
    </TouchableOpacity>
  );
};

const MyGames = () => {
  const [selectedTab, setSelectedTab] = useState<string>(
    BracketBuilderEnum.MY_GAMES,
  );
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateData>({
    year: CountInt.count0,
    month: CountInt.count0,
    day: CountInt.count0,
    timestamp: CountInt.count0,
    dateString: '',
  });

  const today = new Date();
  const maxDate = today.setMonth(today.getMonth() + Length.length1);
  const minDate = today.setMonth(today.getMonth() - Length.length2);

  const gameEmptyList = () => {
    return (
      <View style={gameCardStyles.listEmptyContainer}>
        <Text
          style={bracketBuilderStyles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesToShowYet"
        />
      </View>
    );
  };
  const gameCardCellRenderer = <T,>(props: CellRendererProps<T>) => {
    return (
      <View style={[props.style, { zIndex: MyGamesData.length - props.index }]}>
        {props.children}
      </View>
    );
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <Header
        titleStyle={bracketBuilderStyles.myGamesTitle}
        goBack={goBack}
        title={BracketBuilderEnum.MY_GAMES}
      />
      <View style={bracketBuilderStyles.myGameContainer}>
        <View style={bracketBuilderStyles.switchHeaderTab}>
          <SwitchHeaderButton
            selected={selectedTab === BracketBuilderEnum.MY_GAMES}
            title={BracketBuilderEnum.MY_GAMES}
            count={MyGamesData?.length}
            onPress={() => setSelectedTab(BracketBuilderEnum.MY_GAMES)}
          />
          <SwitchHeaderButton
            selected={selectedTab === BracketBuilderEnum.INVITES}
            title={BracketBuilderEnum.INVITES}
            count={BracketsInviteData?.length}
            onPress={() => setSelectedTab(BracketBuilderEnum.INVITES)}
          />
        </View>
        {MyGamesData?.length > 0 || BracketsInviteData?.length > 0 ? (
          <View style={bracketBuilderStyles.topButtonRowContainer}>
            <Button
              onPress={() => {}}
              title="Buttons.ALL_GAMES"
              role={ButtonRole.primarySelected}
              width={Percentages.percent48}
            />
            <Button
              title={'Buttons.PICK_DATE'}
              onPress={() => setShowCalendar(true)}
              color={Color.white}
              sideImageComponent={
                <CalendarImg
                  width={IconSize.large2}
                  height={IconSize.large2}
                  color={Color.white}
                />
              }
              role={ButtonRole.transparentContainerYellow}
              width={Percentages.percent48}
              titleStyle={bracketBuilderStyles.pickDateButtonTextStyle}
            />
          </View>
        ) : null}
        {selectedTab === BracketBuilderEnum.MY_GAMES ? (
          <FlatList
            data={MyGamesData}
            extraData={MyGamesData}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={gameEmptyList}
            CellRendererComponent={gameCardCellRenderer}
            renderItem={({ item }) => (
              <GameCard
                gameTitle={item.title}
                gameLevel={String(item.gameLevel)}
                players={String(item?.players)}
                age={item?.age}
                roundName={item?.round}
                date={moment(item.date).format(DateFormat.ddd_MMM_DD_h_MM_A)}
              />
            )}
          />
        ) : (
          <FlatList
            data={BracketsInviteData}
            extraData={BracketsInviteData}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <BracketsInviteCard
                inviterUserImg={item?.inviter.avatar}
                inviterName={item?.inviter.name}
                age={item?.ageGroup}
                gameLevel={item?.matchDifficulty}
                tournamentName={item?.tournamentName}
                players={item?.playersCount}
                gameFormat={item?.format}
                date={moment(item?.date).format(DateFormat.ddd_MMM_DD_h_MM_A)}
                invitedDate={moment(item?.invitedDate).format(
                  DateFormat.MMM_DD_h_MM_A,
                )}
                location={item.location}
              />
            )}
          />
        )}
        <CalendarDateSeleteModal
          isVisible={showCalendar}
          minDate={minDate}
          maxDate={maxDate}
          onPressClose={() => setShowCalendar(false)}
          markedDates={{
            [selectedDate?.dateString]: {
              selected: true,
              disableTouchEvent: true,
            },
          }}
          onDayPress={(day: DateData) => {
            setSelectedDate(day);
            setShowCalendar(false);
          }}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default MyGames;
