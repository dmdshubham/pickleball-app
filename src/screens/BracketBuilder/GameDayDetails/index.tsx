import { SectionList, TouchableOpacity, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import {
  CrossIcon,
  GameDayPlayingIcon,
  GameDayWaitingIcon,
  GameNotPlayingIcon,
} from '@assets/images';
import { goBack, navigate } from '@utils/navUtils';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../types/navigationTypes';
import { gameDayInfoStyles } from './styles';
import moment from 'moment';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  Opacity,
  Spacing,
  Timeout,
} from '@constants/common';
import { useEffect, useRef } from 'react';
import { BracketBuilderEnum, CalendarGameType } from '@enums/ENUM';
import * as screens from '@constants/screens';

type GameDayDetailsRouteProps = RouteProp<RootStackParamList, 'GameDayDetails'>;

type GameDayPropsTypes = {
  uuid: string;
  start_time: string;
  user_status: string;
  status: string;
};

const GameDayDetails = () => {
  const route = useRoute<GameDayDetailsRouteProps>();
  const { gameDaysList, gameName, gameFormatId, gameId, isOrganizer } =
    route.params;

  const groupByMonth = (data: typeof gameDaysList) => {
    const grouped: { [key: string]: GameDayPropsTypes[] } = {};

    data.forEach(item => {
      const monthYear = moment(item.start_time).format(DateFormat.MMMM_YYYY);

      if (!grouped[monthYear]) {
        grouped[monthYear] = [];
      }
      grouped[monthYear].push(item);
    });

    return Object.keys(grouped).map(title => ({
      title,
      data: grouped[title],
    }));
  };
  const sectionData = groupByMonth(gameDaysList);

  const findInitialScrollIndex = () => {
    const today = moment();
    let initialIndex = 0;
    for (let i = 0; i < sectionData.length; i++) {
      const sectionDate = moment(sectionData[i].data[0].start_time);
      if (sectionDate.isSameOrAfter(today, CalendarGameType.MONTH)) {
        return i;
      }
    }
    return initialIndex;
  };

  const sectionListRef = useRef<SectionList<any>>(null);
  const initialScrollIndex = findInitialScrollIndex();

  useEffect(() => {
    setTimeout(() => {
      if (sectionListRef.current) {
        sectionListRef.current.scrollToLocation({
          sectionIndex: initialScrollIndex,
          itemIndex: CountInt.count0, // Scroll to the first item in that section
          animated: false,
          viewPosition: CountInt.count0,
        });
      }
    }, Timeout.timeout100);
  }, []);

  const itemSeparatorComponent = () => (
    <View style={gameDayInfoStyles.itemSeparator} />
  );

  const _HandleGameDayPress = (gameDayId: string) => {
    navigate(screens.GAME_DETAILS, {
      gameId: gameId,
      isOrganiser: isOrganizer,
      gameFormatId: gameFormatId,
      gameDayId: gameDayId,
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case BracketBuilderEnum.PLAYING:
        return <GameDayPlayingIcon />;
      case BracketBuilderEnum.NOT_PLAYING:
        return <GameNotPlayingIcon />;
      case BracketBuilderEnum.WAITING:
        return <GameDayWaitingIcon />;
      default:
        break;
    }
  };

  return (
    <CommonSafeAreaView style={gameDayInfoStyles.safeAreaContainer}>
      <Header
        isShowLeftArrow={false}
        containerStyle={gameDayInfoStyles.headerContainer}
        goBack={goBack}
        onPressRightText={goBack}
        rightElement={<CrossIcon />}
        title={gameName}
        titleStyle={gameDayInfoStyles.headerTitleStyle}
      />
      <View style={gameDayInfoStyles.parentContainer}>
        <SectionList
          ref={sectionListRef}
          sections={sectionData}
          stickySectionHeadersEnabled={false}
          keyExtractor={item => item?.uuid}
          ItemSeparatorComponent={itemSeparatorComponent}
          showsVerticalScrollIndicator={false}
          renderSectionHeader={({ section: { title } }) => (
            <View style={gameDayInfoStyles.sectionHeaderStyle}>
              <Text
                content={title}
                lineHeight={Spacing.large3}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
              />
            </View>
          )}
          renderItem={({ item }: { item: GameDayPropsTypes }) => {
            const formattedDay = moment(item?.start_time).format(
              DateFormat.dddd_D,
            );
            const formattedTime = moment(item?.start_time).format(
              DateFormat.HH_MM_A,
            );
            return (
              <TouchableOpacity
                onPress={() => _HandleGameDayPress(item?.uuid)}
                activeOpacity={Opacity.opacity8}
                style={gameDayInfoStyles.gameDayDateContainer}>
                <View style={gameDayInfoStyles.gameDayDateTextWrapper}>
                  <Text
                    content={formattedDay}
                    lineHeight={Spacing.large3}
                    fontFamily={Fonts.sfProRegular}
                    color={Color.white}
                  />
                </View>
                <View style={gameDayInfoStyles.gameDayDateTextIconWrapper}>
                  <Text
                    content={formattedTime}
                    lineHeight={Spacing.large3}
                    fontFamily={Fonts.sfProRegular}
                    color={Color.white}
                    style={gameDayInfoStyles.gameDayTimeTextStyle}
                  />
                  {getStatusIcon(item?.user_status)}
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default GameDayDetails;
