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

const GameInfo = ({route}) => {
  const navigation = useNavigation<NavigationProp>();
  const [isJoined, setIsJoined] = useState(false)
  const { gameDetails } = route?.params
  const goingCount = 3
  const inVitedCount = 2
  const userName = 'Abhishek Agrawal';
  const userRatings = '3.5';
  const plusButtonClick = () => {}
  const onBackPress = () => {
    goBack()
  }
  const onJoinPress = () => {
    // Join Game logic
    setIsJoined(true)
  }
  const inviteFriends = () => {
  }
  const renderProfiles = () => {
    return(
      <ProfileRatingCard ratings={userRatings} userName={userName} />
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
          <Text content={`${Labels.gameScreen.Going} (${goingCount})`} style={styles.playerCount}/>
        </View>
        <FlatList 
          data={[1,2,3]}
          scrollEnabled={false}
          renderItem={renderProfiles}
          contentContainerStyle={styles.playerList}
        />
        <View style={styles.flexRow}>
          <WhiteClock />
          <Text content={`${Labels.gameScreen.Invited} (${inVitedCount})`} style={styles.playerCount}/>
        </View>
        <FlatList 
          data={[1,2]}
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
