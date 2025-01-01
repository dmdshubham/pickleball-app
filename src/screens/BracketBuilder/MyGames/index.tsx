import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

import Text from '@components/Text';
import Header from '@components/Header';
import { BracketBuilderEnum } from '@enums/ENUM';
import { goBack } from '@utils/navUtils';
import { Color, Fonts, FontSizes, Opacity } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Card from '@components/BracketBuilder/UI/PickupPickleball/card';
import { rf } from '@utils/commonUtils';

import {
  MyGamesData,
  BracketsInviteData,
  pickupPickleball,
} from '../../../data/DummyDataList';
import { CellRendererProps, SwitchHeaderButtonProps } from '../types';
import { bracketBuilderStyles } from '../styles';
import BracketsInviteCard from '../InviteCard';
import GameCard from '../MyGameCard';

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

  const gameEmptyList = () => {
    return (
      <View>
        <Text
          style={bracketBuilderStyles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesToShowYet"
        />
        {pickupPickleball
          .filter(item => item?.title !== BracketBuilderEnum.MY_GAMES)
          .map((item, index) => (
            <Card
              style={bracketBuilderStyles.cardStyle}
              key={index}
              data={item}
              handlePress={() => {}}
            />
          ))}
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
              />
            )}
          />
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default MyGames;
