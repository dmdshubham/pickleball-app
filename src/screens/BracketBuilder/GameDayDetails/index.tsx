import { SectionList, TouchableOpacity, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { CrossIcon } from '@assets/images';
import { goBack, navigate } from '@utils/navUtils';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../types/navigationTypes';
import { createGameDayInfoStyles } from './styles';
import moment from 'moment-timezone';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Dimension,
  Fonts,
  FontSizes,
  Opacity,
  Spacing,
  Timeout,
} from '@constants/common';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BracketBuilderEnum, CalendarGameType, Status } from '@enums/ENUM';
import * as screens from '@constants/screens';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';

type GameDayDetailsRouteProps = RouteProp<RootStackParamList, 'GameDayDetails'>;

type GameDayPropsTypes = {
  uuid: string;
  start_time: string;
  user_status: string;
  status: string;
};

const GameDayDetails = () => {
  const route = useRoute<GameDayDetailsRouteProps>();
  const {
    dispatch,
    pickupGameDetails,
    pickupGameData,
    setPickupGameDetailData,
  } = useGetPickupGameDetails();
  const { theme } = useTheme();
  const gameDayInfoStyles = createGameDayInfoStyles(theme);
  const { gameName, gameId, isOrganizer, routeFrom } = route.params;
  const [loading, setLoading] = useState<boolean>();

  useEffect(() => {
    _handlePickupGameInfo(gameId, true);
  }, [gameId]);

  const _handlePickupGameInfo = useCallback(
    (game_id: string, isLoading: boolean) => {
      setLoading(isLoading);
      dispatch(pickupGameDetails(game_id))
        .then(gameResp => {
          if (gameResp.meta.requestStatus === Status.FULLFILLED) {
            setPickupGameDetailData(gameResp.payload);
          }
        })
        .finally(() => setLoading(false));
    },
    [dispatch],
  );

  const pastGameDays = pickupGameData?.past_game_days
    ? [...pickupGameData.past_game_days].reverse()
    : [];

  const gameDaysList = pickupGameData
    ? [...pastGameDays, ...pickupGameData.upcoming_game_days]
    : [];

  const groupByMonth = (data?: typeof gameDaysList) => {
    const grouped: { [key: string]: GameDayPropsTypes[] } = {};
    data?.forEach(item => {
      const monthYear = moment(item?.start_time).format(DateFormat.MMMM_YYYY);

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
    for (let i = CountInt.count0; i < sectionData?.length; i++) {
      if (sectionData[i]?.data?.length > CountInt.count0) {
        const sectionDate = moment(
          sectionData[i]?.data[CountInt.count0]?.start_time,
        );
        if (sectionDate.isSameOrAfter(today, CalendarGameType.MONTH)) {
          return i;
        }
      }
    }
    return CountInt.count0;
  };

  const sectionListRef = useRef<SectionList<any>>(null);
  const initialScrollIndex = findInitialScrollIndex();

  useEffect(() => {
    if (sectionData?.length > CountInt.count0) {
      const timeout = setTimeout(() => {
        try {
          sectionListRef.current?.scrollToLocation({
            sectionIndex: initialScrollIndex,
            itemIndex: CountInt.count0,
            animated: false,
            viewPosition: CountInt.count0,
          });
        } catch (error) {
          console.warn('Scroll failed:', error);
        }
      }, Timeout.timeout1Sec);
      return () => clearTimeout(timeout);
    }
  }, [sectionData, initialScrollIndex]);

  const itemSeparatorComponent = () => (
    <View style={gameDayInfoStyles.itemSeparator} />
  );

  const GameStatusComponent = ({
    status = '',
    backgroundColor = '',
  }: {
    status: string;
    backgroundColor: string;
  }) => (
    <View
      style={[
        gameDayInfoStyles.statusTextStyle,
        {
          backgroundColor: backgroundColor,
        },
      ]}>
      <Text
        content={status}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontSmall4}
        lineHeight={Spacing.large2}
        color={theme.colors.background}
      />
    </View>
  );

  const _HandleGameDayPress = (gameDayId: string) => {
    if (routeFrom === screens.PICKUP_CREATED_GAMES) {
      navigate(screens.PICKUP_CREATED_GAMES, {
        gameId: gameId,
        isOrganiser: isOrganizer,
        gameDayId: gameDayId,
        routeFrom: screens.GAME_DAY_DETAILS,
      });
    } else {
      navigate(screens.GAME_DETAILS, {
        gameId: gameId,
        isOrganizer: isOrganizer,
        gameDayId: gameDayId,
      });
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case BracketBuilderEnum.PLAYING:
        return (
          <GameStatusComponent
            status="Labels.setStatus.playing"
            backgroundColor={Color.deepGreen}
          />
        );
      case BracketBuilderEnum.NOT_PLAYING:
        return (
          <GameStatusComponent
            status="Labels.setStatus.NotPlaying"
            backgroundColor={Color.gameStatusRed}
          />
        );
      case BracketBuilderEnum.WAITING:
        return (
          <GameStatusComponent
            status="Labels.setStatus.Waiting"
            backgroundColor={Color.gameStatusOrange}
          />
        );
      default:
        break;
    }
  };

  const deviceTimezone = moment.tz.guess();

  return (
    <CommonSafeAreaView>
      <Header
        isShowLeftArrow={false}
        containerStyle={gameDayInfoStyles.headerContainer}
        goBack={goBack}
        onPressRightText={goBack}
        rightElement={
          <View style={gameDayInfoStyles.closeIconBG}>
            <CrossIcon color={Color.white} />
          </View>
        }
        title={gameName}
        titleStyle={gameDayInfoStyles.headerTitleStyle}
      />
      <View style={gameDayInfoStyles.parentContainer}>
        {loading ? (
          <ActivityIndicatorComponent visible={loading} />
        ) : (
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
              const formattedTime = moment(item?.start_time)
                .tz(deviceTimezone)
                .format(DateFormat.H_MM_A_Z);
              return (
                <TouchableOpacity
                  onPress={() => _HandleGameDayPress(item?.uuid)}
                  activeOpacity={Opacity.opacity8}
                  style={gameDayInfoStyles.gameDayDateContainer}>
                  <View style={gameDayInfoStyles.gameDayDateTextWrapper}>
                    <Text
                      content={formattedDay}
                      lineHeight={Spacing.large3}
                      fontFamily={Fonts.interRegular}
                      fontSize={FontSizes.fontMedium1}
                    />
                  </View>
                  <View style={gameDayInfoStyles.gameDayDateTextIconWrapper}>
                    <Text
                      content={formattedTime}
                      lineHeight={Spacing.large3}
                      fontFamily={Fonts.interRegular}
                      fontSize={FontSizes.fontMedium1}
                      style={gameDayInfoStyles.gameDayTimeTextStyle}
                    />
                    {getStatusText(item?.user_status)}
                  </View>
                </TouchableOpacity>
              );
            }}
            getItemLayout={(_, index) => ({
              length: Dimension.medium4,
              offset: Dimension.medium4 * index,
              index,
            })}
            onScrollToIndexFailed={info => {
              // Scroll to the closest possible offset
              sectionListRef.current?.scrollToLocation({
                sectionIndex: info.highestMeasuredFrameIndex ?? CountInt.count0,
                itemIndex: CountInt.count0,
                animated: false,
              });
            }}
          />
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default GameDayDetails;
