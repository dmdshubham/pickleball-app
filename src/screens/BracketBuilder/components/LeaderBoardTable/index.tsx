import React, { useRef, useState } from 'react';
import { View, FlatList, Image, ScrollView } from 'react-native';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  ResizeMode,
} from '@constants/common';
import { leaderBoardStyles } from '@screens/BracketBuilder/styles';
import { LeaderBoardTableEnums, SignEnum } from '@enums/ENUM';
import {
  CellTextComponentTypes,
  LeaderBoardPlayerTypes,
  LeaderBoardTableProps,
  PlayerData,
} from '@screens/BracketBuilder/types';
import {
  leaderBoardTitles,
  tableDataArray,
} from '../../../../data/DummyDataList';
import { formatPlayerName } from '@utils/commonUtils';

interface RenderItemProps {
  item: PlayerData;
  index: number;
}

const CellTextComponent = ({
  title,
  style,
  titleStyle,
  color,
  fontFamily,
  fontSize,
  onLayout,
}: CellTextComponentTypes) => {
  return (
    <View onLayout={onLayout} style={style}>
      <Text
        color={color}
        fontSize={fontSize}
        fontFamily={fontFamily}
        content={title}
        style={titleStyle}
      />
    </View>
  );
};

const LeaderBoardPlayer = ({
  style,
  isDoubles = false,
  serialNumber,
  playerName,
  playerProfile,
  partnerProfile,
  partnerName,
}: LeaderBoardPlayerTypes) => {
  return (
    <View style={style}>
      <Text
        content={serialNumber}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        color={Color.white}
        style={leaderBoardStyles.numberCountText}
      />
      <View>
        <View style={leaderBoardStyles.playerImageNameContainer}>
          <Image
            resizeMode={ResizeMode.contain}
            style={[
              leaderBoardStyles.profileStyle,
              isDoubles && leaderBoardStyles.playerDoublesProfileImage,
            ]}
            source={{ uri: playerProfile }}
          />
          <Text
            style={leaderBoardStyles.playerNameTextStyle}
            content={formatPlayerName(playerName, isDoubles)}
            numberOfLines={isDoubles ? CountInt.count1 : CountInt.count2}
            fontSize={FontSizes.fontSmall2}
            fontFamily={Fonts.sfProRegular}
            color={Color.white}
          />
        </View>
        {isDoubles && (
          <View style={leaderBoardStyles.partnerImageNameContainer}>
            <Image
              resizeMode={ResizeMode.contain}
              style={leaderBoardStyles.partnerProfileImageStyle}
              source={{ uri: playerProfile }}
            />
            <Text
              style={leaderBoardStyles.playerNameTextStyle}
              content={formatPlayerName(playerName, isDoubles)}
              numberOfLines={CountInt.count1}
              fontSize={FontSizes.fontSmall2}
              fontFamily={Fonts.sfProRegular}
              color={Color.white}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const LeaderBoardTable: React.FC<LeaderBoardTableProps> = ({
  data,
  poolTitle,
  isDoubleTables,
}) => {
  const maxWidthsRef = useRef<{ [key: string]: number }>({});
  const [maxWidths, setMaxWidths] = useState<{ [key: string]: number }>({});

  const handleLayout = (columnKey: string, event: any) => {
    const { width } = event.nativeEvent.layout;
    if (
      !maxWidthsRef.current[columnKey] ||
      width > maxWidthsRef.current[columnKey]
    ) {
      maxWidthsRef.current[columnKey] = width;
      setMaxWidths(prev => ({ ...prev, [columnKey]: width }));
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
          title={poolTitle && !isDoubleTables ? poolTitle : ''}
        />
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

  const renderItem = ({ item, index }: RenderItemProps) => {
    const updatedTableDataArray = tableDataArray.map((data, idx) => ({
      ...data,
      value:
        item?.[`stat${idx + CountInt.count1}`] === CountInt.count0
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
          playerProfile={item.playerProfile}
          playerName={item.playerName}
          isDoubles={isDoubleTables}
        />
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
                : [leaderBoardStyles.cellWrapper, leaderBoardStyles.borderStyle]
            }
            titleStyle={leaderBoardStyles.cellText}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={leaderBoardStyles.container}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={leaderBoardStyles.horizontalContainerStyle}
        horizontal>
        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={listHeaderComponent}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
        />
      </ScrollView>
    </View>
  );
};

export default LeaderBoardTable;
