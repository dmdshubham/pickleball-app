import React, { useState } from 'react';
import { FlatList, Image, SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';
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
import { goBack, navigate, push } from '@utils/navUtils';
import { DummyUserImage, GameMemberList } from '../../data/DummyDataList';
import * as screens from '../../constants/screens';
import Settings from '@assets/images/settings';
import GamePermissionPopup from './GamePermissionPopup';

const GameInfo = ({ route }) => {
  const [isJoined, setIsJoined] = useState(false)
  const [goingMemberList, setGoingMemberList] = useState(GameMemberList)
  const [invitedMemberList, setInvitedMemberList] = useState(GameMemberList)
  const [showGamePermissions, setShowGamePermissions] = useState(false)
  const { gameDetails } = route?.params
  const plusButtonClick = () => { }
  const onBackPress = () => {
    goBack()
  }
  const onJoinPress = () => {
    // Join Game logic
    setIsJoined(true)
  }

  const removePlayer = () => {
      // Remove player logic
  }

  const inviteFriends = () => {
    navigate(screens.GAME_INVITE)
  }
  const renderProfiles = ({item, index}) => {
    return(
      <ProfileRatingCard 
        userDetails={item} 
        canRemove={isSelfOrOrganiser()}
        removePlayer={removePlayer}
      />
    )
  }

  const isSelfOrOrganiser = () => {
    const isSelf = false;
    const isOrganiser = isUserOrganiser();
    return isSelf || isOrganiser;
  }

  const openGameSettings = ()=> {
    setShowGamePermissions(true)
  }

  const closePopup = () => {
    setShowGamePermissions(false)
  }

  const isUserOrganiser = () => {
    // check for login user
    return true
  }

  const onEditGame = () => {
    push(screens.CREATE_NEW_GAME, { isEdit: true })
  }

  const organiserSettingsView = () => (
    <View style={styles.organiserView}>
      <View style={styles.leftContainer}>
        <View style={[styles.circle]}>
          <Image
            source={{
              uri: DummyUserImage,
            }}
            style={styles.image}
          />
        </View>
        <Text
          content={Labels.gameScreen.youAreOrganiser}
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansMedium}
          style={styles.organiserText}
        />
      </View>
      <TouchableOpacity onPress={openGameSettings}>
        <Settings color={Color.arcticLime} />
      </TouchableOpacity>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <GameCardHeader item={gameDetails} isGameInfoHeader={true} />
      <View style={styles.gameDetailView}>
        {isUserOrganiser() && organiserSettingsView()}
        <GameCardDetails item={gameDetails} canEdit={isUserOrganiser()} editGame={onEditGame} />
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
        <ScrollView >
          <View style={styles.flexRow}>
            <WhiteCheck />
            <Text content={`${Labels.gameScreen.Going} (${goingMemberList.length})`} style={styles.playerCount}/>
          </View>
          <FlatList 
            data={goingMemberList}
            extraData={goingMemberList}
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
            extraData={invitedMemberList}
            scrollEnabled={false}
            renderItem={renderProfiles}
            contentContainerStyle={styles.playerList}
          />
        </ScrollView>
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
      {showGamePermissions && <GamePermissionPopup handleClose={closePopup} />}
    </SafeAreaView>
  );
};

export default GameInfo;
