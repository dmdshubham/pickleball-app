import React, { useRef, useState } from 'react';
import { View, FlatList, ScrollView } from 'react-native';
import {
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
} from '@constants/common';
import { leaderBoardStyles } from '@screens/BracketBuilder/styles';
import { LeaderBoardTableEnums, SignEnum } from '@enums/ENUM';
import {
  LeaderBoardTableProps,
  RenderLeaderBoardItemProps,
} from '@screens/BracketBuilder/types';
import {
  leaderBoardTitles,
  tableDataArray,
} from '../../../../data/DummyDataList';
import { LeaderBoardPlayer } from '../LeaderBoardPlayer';
import { CellTextComponent } from '../LeaderBoardCellText';

const LeaderBoardTable: React.FC<LeaderBoardTableProps> = ({
  data,
  poolTitle,
  isDoubleTables,
}) => {
  const maxWidthsRef = useRef<{ [key: string]: number }>({});
  const [maxWidths, setMaxWidths] = useState<{ [key: string]: number }>({});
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

  const listHeaderComponent = () => {
    return (
      <View style={leaderBoardStyles.headerRow}>
        <CellTextComponent
          style={leaderBoardStyles.playerNameWrapper}
          color={Color.white}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          // title={poolTitle && !isDoubleTables ? poolTitle : ''} // this line will remove once other data with sync with other APIs
          title={poolTitle ?? ''}
        />
      </View>
    );
  };

  const listHeaderComponent1 = () => {
    return (
      <View style={leaderBoardStyles.headerRow}>
        {leaderBoardTitles?.map((cellItem, idx) => (
          <CellTextComponent
            key={idx}
            style={
              cellItem?.id === CountInt.count6 ||
              cellItem?.id === CountInt.count7
                ? [
                    leaderBoardStyles.cellPercentWrapper,
                    {
                      minWidth:
                        cellItem?.id === CountInt.count6
                          ? maxWidths[LeaderBoardTableEnums.POINT_DIFF_PERCENT]
                          : cellItem?.id === CountInt.count7
                            ? maxWidths[
                                LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT
                              ]
                            : Dimension.medium3,
                    },
                  ]
                : leaderBoardStyles.cellWrapper
            }
            title={cellItem.title}
            titleStyle={leaderBoardStyles.headerText}
          />
        ))}
      </View>
    );
  };

  const renderItem = ({ item, index }: RenderLeaderBoardItemProps) => {
    const updatedTableDataArray = tableDataArray.map((data, idx) => ({
      ...data,
      value: item?.[`stat${idx + CountInt.count1}`]
        ? SignEnum.minus
        : item?.[`stat${idx + CountInt.count1}`].toString(),
    }));

    return (
      <View style={leaderBoardStyles.row}>
        <LeaderBoardPlayer
          style={[
            leaderBoardStyles.playerNameWrapper,
            leaderBoardStyles.borderStyle,
          ]}
          serialNumber={String(index + CountInt.count1)}
          playerProfile1={item?.playerProfile1}
          playerProfile2={item?.playerProfile2}
          playerName1={item.playerName1}
          playerName2={item.playerName2}
          isDoubles={isDoubleTables}
        />
        {/* <ScrollView
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={leaderBoardStyles.horizontalContainerStyle}
          horizontal>
          {updatedTableDataArray?.map((statItem, idx) => (
            <CellTextComponent
              onLayout={event => {
                if (statItem.id === CountInt.count6) {
                  handleLayout(LeaderBoardTableEnums.POINT_DIFF_PERCENT, event);
                } else if (statItem.id === CountInt.count7) {
                  handleLayout(
                    LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT,
                    event,
                  );
                }
              }}
              key={statItem.value + idx}
              title={statItem.value}
              style={
                statItem.id === CountInt.count6 ||
                statItem.id === CountInt.count7
                  ? [
                      leaderBoardStyles.cellPercentWrapper,
                      leaderBoardStyles.borderStyle,
                      {
                        minWidth:
                          statItem.id === CountInt.count6
                            ? maxWidths[
                                LeaderBoardTableEnums.POINT_DIFF_PERCENT
                              ]
                            : statItem.id === CountInt.count7
                              ? maxWidths[
                                  LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT
                                ]
                              : Dimension.medium3,
                      },
                    ]
                  : [
                      leaderBoardStyles.cellWrapper,
                      leaderBoardStyles.borderStyle,
                    ]
              }
              titleStyle={leaderBoardStyles.cellText}
            />
          ))}
        </ScrollView> */}
      </View>
    );
  };
  const renderItem1 = ({ item, index }: RenderLeaderBoardItemProps) => {
    const updatedTableDataArray = tableDataArray.map((data, idx) => ({
      ...data,
      value: item?.[`stat${idx + CountInt.count1}`]
        ? SignEnum.minus
        : item?.[`stat${idx + CountInt.count1}`].toString(),
    }));

    return (
      <View style={leaderBoardStyles.row}>
        {/* <LeaderBoardPlayer
          style={[
            leaderBoardStyles.playerNameWrapper,
            leaderBoardStyles.borderStyle,
          ]}
          serialNumber={String(index + CountInt.count1)}
          playerProfile1={item?.playerProfile1}
          playerProfile2={item?.playerProfile2}
          playerName1={item.playerName1}
          playerName2={item.playerName2}
          isDoubles={isDoubleTables}
        /> */}

        {updatedTableDataArray?.map((statItem, idx) => (
          <CellTextComponent
            onLayout={event => {
              if (statItem.id === CountInt.count6) {
                handleLayout(LeaderBoardTableEnums.POINT_DIFF_PERCENT, event);
              } else if (statItem.id === CountInt.count7) {
                handleLayout(LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT, event);
              }
            }}
            key={statItem.value + idx}
            title={statItem.value}
            style={
              statItem.id === CountInt.count6 || statItem.id === CountInt.count7
                ? [
                    leaderBoardStyles.cellPercentWrapper,
                    leaderBoardStyles.borderStyle,
                    {
                      minWidth:
                        statItem.id === CountInt.count6
                          ? maxWidths[LeaderBoardTableEnums.POINT_DIFF_PERCENT]
                          : statItem.id === CountInt.count7
                            ? maxWidths[
                                LeaderBoardTableEnums.HEAD_TO_HEAD_PERCENT
                              ]
                            : Dimension.medium3,
                    },
                  ]
                : [
                    leaderBoardStyles.cellWrapper,
                    leaderBoardStyles.borderStyle,
                    { height: 60 },
                  ]
            }
            titleStyle={leaderBoardStyles.cellText}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={leaderBoardStyles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
        {/* <View style={{ width: '49%' }}> */}
        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={listHeaderComponent}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
        />
        {/* </View> */}
        <View>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ marginTop: 38 }}
            horizontal>
            <FlatList
              data={data}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={listHeaderComponent1}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderItem1}
            />
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default LeaderBoardTable;
