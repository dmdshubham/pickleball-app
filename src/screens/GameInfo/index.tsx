import React, { useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
  FontSizes,
  Fonts,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import GameCardHeader from '@components/GameCard/GameCardHeader';
import GameCardDetails from '@components/GameCard/GameCardDetails';
import Text from '@components/Text';
import { PlusBlack } from '@assets/images';
import ProfileRatingCard from '@components/ProfileRatingCard';
import WhiteCheck from '@assets/images/WhiteCheck';
import WhiteClock from '@assets/images/WhiteClock';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { goBack, navigate } from '@utils/navUtils';
import { GameMemberList } from '../../data/DummyDataList';
import * as screens from '../../constants/screens';

const GameInfo = ({route}) => {
  const navigation = useNavigation<NavigationProp>();
  const [isJoined, setIsJoined] = useState(false)
  const [goingMemberList, setGoingMemberList] = useState(GameMemberList)
  const [invitedMemberList, setInvitedMemberList] = useState(GameMemberList)
  const { gameDetails } = route?.params
  const plusButtonClick = () => {}
  const onBackPress = () => {
    goBack()
  }
  const onJoinPress = () => {
    // Join Game logic
    setIsJoined(true)
  }
  const inviteFriends = () => {
    navigate(screens.GAME_INVITE)
  }
  const renderProfiles = ({item, index}) => {
    return(
      <ProfileRatingCard userDetails={item} />
    )
  }
  return (
    <View style={styles.container}>
      <GameCardHeader item={gameDetails} isGameInfoHeader={true} />
      <View style={styles.gameDetailView}>
        <GameCardDetails item={gameDetails} />
        <View style={styles.addPlayerView}>
          <Text 
            content={Labels.gameScreen.Player}
            fontSize={FontSizes.fontMedium5}
            fontFamily={Fonts.workSansMedium}
          />
          <TouchableOpacity style={styles.plusIconView} onPress={plusButtonClick} >
            <PlusBlack />
          </TouchableOpacity>
        </View>
        <View style={styles.flexRow}>
          <WhiteCheck />
          <Text content={`${Labels.gameScreen.Going} (${goingMemberList.length})`} style={styles.playerCount}/>
        </View>
        <FlatList 
          data={goingMemberList}
          scrollEnabled={false}
          renderItem={renderProfiles}
          contentContainerStyle={styles.playerList}
        />
        <View style={styles.flexRow}>
          <WhiteClock />
          <Text content={`${Labels.gameScreen.Invited} (${invitedMemberList.length})`} style={styles.playerCount}/>
        </View>
        <FlatList 
          data={invitedMemberList}
          scrollEnabled={false}
          renderItem={renderProfiles}
          contentContainerStyle={styles.playerList}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          width={Percentages.percent45}
          title={Buttons.BACK}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={(onBackPress)}
        />
        {isJoined ? 
        <Button
          width={Percentages.percent45}
          color={Color.chineseBlack}
          title={Buttons.INVITE_FRIENDS}
          role={ButtonRole.primary}
          onPress={inviteFriends}
        /> : 
        <Button
          width={Percentages.percent45}
          color={Color.chineseBlack}
          title={Buttons.JOIN}
          role={ButtonRole.primary}
          onPress={onJoinPress}
        />
      }
      
    </View>   
    </View>
  );
};

export default GameInfo;
