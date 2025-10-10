import React, { useRef, useState } from 'react';
import {
  View,
  FlatList,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import {
  BorderWidth,
  CountInt,
  Dimension,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { leaderBoardStyles } from '@screens/BracketBuilder/styles';
import { LeaderBoardTableEnums, SignEnum } from '@enums/ENUM';
import { RenderLeaderBoardItemProps } from '@screens/BracketBuilder/types';
import {
  getFinalStandingsColumnTitles,
  finalStandingTableDataArray,
} from '../../../../data/DummyDataList';
import { LeaderBoardPlayer } from '../LeaderBoardPlayer';
import { CellTextComponent } from '../LeaderBoardCellText';
import { createFinalStandingStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import { ShowGlobalToast } from '@utils/toastProvider';

interface FinalStandingTableProps {
  data?: {
    id: string;
    uuid: string;
    playerName: string;
    playerProfile: string;
    stat1: number;
    stat2: number;
    stat3: number;
    stat4: number;
    stat5?: number;
    stat6?: number;
    stat7?: number;
  }[];
  onPressColumnTitle: (val: string) => void;
  isKotcDupr?: boolean;
  hidePoolColumn?: boolean;
  isDoublesTable?: boolean;
}

const FinalStandingTable: React.FC<FinalStandingTableProps> = ({
  data,
  onPressColumnTitle,
  isKotcDupr,
  hidePoolColumn,
  isDoublesTable,
}) => {
  const maxWidthsRef = useRef<{ [key: string]: number }>({});
  const [maxWidths, setMaxWidths] = useState<{ [key: string]: number }>({});
  const [hideProfile, setHideProfile] = useState<boolean>(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const { theme } = useTheme();
  const styles = createFinalStandingStyles(theme);

  const handleLayout = (columnKey: string, event: any) => {
    const { width } = event.nativeEvent.layout;
    const newWidth = Math.max(width, Dimension.medium3);

    if (
      !maxWidthsRef.current[columnKey] ||
      newWidth > maxWidthsRef.current[columnKey]
    ) {
      maxWidthsRef.current[columnKey] = newWidth;
      setMaxWidths(prev => ({ ...prev, [columnKey]: newWidth }));
    }
  };
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    setHideProfile(offsetX > CountInt.count10); // Hide profile when scrolled left
  };

  const finalStandingsColumnTitles = getFinalStandingsColumnTitles(isKotcDupr);

  const pointsListHeaderComponent = () => {
    return (
      <View style={styles.headerRow}>
        {finalStandingsColumnTitles
          ?.filter(val => (hidePoolColumn ? val.id !== CountInt.count1 : val))
          ?.map((cellItem, idx) => (
            <CellTextComponent
              key={idx}
              style={
                cellItem?.id !== CountInt.count1
                  ? [
                      styles.cellPercentWrapper,
                      {
                        minWidth:
                          cellItem?.id === CountInt.count2
                            ? maxWidths[LeaderBoardTableEnums.WIN_PERCENT]
                            : cellItem?.id === CountInt.count3
                              ? maxWidths[LeaderBoardTableEnums.WIN_LOSE]
                              : cellItem?.id === CountInt.count5
                                ? maxWidths[
                                    LeaderBoardTableEnums.POINT_DIFF_PERCENT
                                  ]
                                : cellItem?.id === CountInt.count6
                                  ? maxWidths[
                                      LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT
                                    ]
                                  : cellItem?.id === CountInt.count7
                                    ? maxWidths[
                                        LeaderBoardTableEnums.EARNED_AGAINST
                                      ]
                                    : Dimension.medium3,
                      },
                    ]
                  : styles.cellWrapper
              }
              title={cellItem.title}
              titleStyle={styles.headerText}
              onPressColumnTitle={() => onPressColumnTitle(cellItem.title)}
            />
          ))}
      </View>
    );
  };

  const renderPlayerNameItem = ({
    item,
    index,
  }: RenderLeaderBoardItemProps) => {
    return (
      <View style={leaderBoardStyles.row}>
        <LeaderBoardPlayer
          style={[
            styles.playerNameWrapper,
            styles.borderStyle,
            isDoublesTable && item.playerName2
              ? leaderBoardStyles.doublesHeight
              : {},
            {
              borderLeftWidth: Spacing.xxSmall,
            },
          ]}
          serialNumber={String(index + CountInt.count1)}
          playerProfile1={item?.playerProfile}
          playerProfile2={item?.playerProfile2}
          playerName1={item.playerName}
          playerName2={item?.playerName2}
          isDoubles={isDoublesTable}
          onClickPlayerOne={() => {
            if (item?.viewable) {
              navigate(USER_PROFILE, {
                userId: item.uuid,
              });
            } else {
              ShowGlobalToast(
                'Alert.profileAccessDenied',
                ToastEnumType.info,
                Timeout.timeout0,
                ToastEnumType.modal,
              );
            }
          }}
          onClickPlayerTwo={() => {
            if (item?.viewable) {
              navigate(USER_PROFILE, {
                userId: item.uuid2,
              });
            } else {
              ShowGlobalToast(
                'Alert.profileAccessDenied',
                ToastEnumType.info,
                Timeout.timeout0,
                ToastEnumType.modal,
              );
            }
          }}
          // hideProfile={hideProfile} //  TODO: COMMENTED AS OF NOW BECAUSE DUE TO STATIC WIDTH HIDING PROFILE WON'T AFFECT THE TABLE SIZES. NEED JASON REVIEW ON THAT.
        />
      </View>
    );
  };

  const renderPlayerPointsItem = ({
    item,
    index,
  }: RenderLeaderBoardItemProps) => {
    const updatedTableDataArray = finalStandingTableDataArray.map(
      (data, idx) => ({
        ...data,
        value:
          item?.[`stat${idx + CountInt.count1}`]?.length < 1
            ? SignEnum.minus
            : item?.[`stat${idx + CountInt.count1}`]?.toString(),
      }),
    );

    return (
      <View style={styles.row}>
        {updatedTableDataArray
          ?.filter(val => (hidePoolColumn ? val.id !== CountInt.count1 : val))
          ?.map((statItem, idx) => (
            <CellTextComponent
              onLayout={event => {
                if (statItem.id === CountInt.count2) {
                  handleLayout(LeaderBoardTableEnums.WIN_PERCENT, event);
                } else if (statItem.id === CountInt.count3) {
                  handleLayout(LeaderBoardTableEnums.WIN_LOSE, event);
                } else if (statItem.id === CountInt.count5) {
                  handleLayout(LeaderBoardTableEnums.POINT_DIFF_PERCENT, event);
                } else if (statItem.id === CountInt.count6) {
                  handleLayout(
                    LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT,
                    event,
                  );
                } else if (statItem.id === CountInt.count7) {
                  handleLayout(LeaderBoardTableEnums.EARNED_AGAINST, event);
                }
              }}
              key={statItem.value + idx}
              title={statItem.value}
              style={
                statItem.id !== CountInt.count1
                  ? [
                      styles.cellPercentPointsWrapper,
                      styles.borderStyle,
                      statItem.id === CountInt.count7 && {
                        borderRightWidth: BorderWidth.small1,
                      },
                      {
                        minWidth:
                          statItem?.id === CountInt.count2
                            ? maxWidths[LeaderBoardTableEnums.WIN_PERCENT]
                            : statItem?.id === CountInt.count3
                              ? maxWidths[LeaderBoardTableEnums.WIN_LOSE]
                              : statItem?.id === CountInt.count5
                                ? maxWidths[
                                    LeaderBoardTableEnums.POINT_DIFF_PERCENT
                                  ]
                                : statItem?.id === CountInt.count6
                                  ? maxWidths[
                                      LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT
                                    ]
                                  : statItem?.id === CountInt.count7
                                    ? maxWidths[
                                        LeaderBoardTableEnums.EARNED_AGAINST
                                      ]
                                    : Dimension.medium3,

                        height:
                          isDoublesTable && item?.playerName2
                            ? Spacing.spacing88
                            : Spacing.xxxxLarge2,
                      },
                    ]
                  : [
                      styles.cellWrapper,
                      styles.borderStyle,
                      {
                        height:
                          isDoublesTable && item?.playerName2
                            ? Spacing.spacing88
                            : Spacing.xxxxLarge2,
                      },
                    ]
              }
              titleStyle={styles.cellText}
            />
          ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.tableRowContainer}>
        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderPlayerNameItem}
        />
        <ScrollView
          bounces={false}
          ref={scrollViewRef}
          scrollEventThrottle={CountInt.count16}
          onScroll={handleScroll}
          showsHorizontalScrollIndicator={false}
          style={leaderBoardStyles.pointsListStyle}
          horizontal>
          <FlatList
            data={data}
            ListHeaderComponent={pointsListHeaderComponent}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderPlayerPointsItem}
          />
        </ScrollView>
      </View>
    </View>
  );
};

export default FinalStandingTable;
