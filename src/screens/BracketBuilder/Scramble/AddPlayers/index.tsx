import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { FontSizes, Fonts, Length } from '@constants/common';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import {
  CHAT_USER_DEFAULT_PIC,
  CrossIcon,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import { friendsDummyData } from '../../../../data/DummyDataList';

const AddPlayers = () => {
  const { t } = useTranslation();
  const [currentSearchText, setCurrentSearchText] = useState('');
  const [players, setPlayers] = useState(friendsDummyData);

  const handleSelectPlayer = (id: number) => {
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === id
          ? { ...player, isSelected: !player.isSelected }
          : player,
      ),
    );
  };

  const getSelectedPlayers = () => players.filter(player => player.isSelected);

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(currentSearchText.toLowerCase()),
  );

  const renderSelectedPlayerList = ({ item }) => {
    return (
      <View style={styles.selectedPlayerView}>
        <View style={styles.rowSpaceBetween}>
          <View style={styles.rowCenter}>
            <Image source={CHAT_USER_DEFAULT_PIC} style={styles.userIcon} />
            <Text content={item.name} style={styles.selectedPlayerNameStyle} />
          </View>
          <TouchableOpacity
            onPress={() => handleSelectPlayer(item.id)}
            style={styles.crossIconStyle}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderPlayerList = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => handleSelectPlayer(item.id)}
        style={styles.rowSpaceBetween}>
        <View style={styles.rowCenter}>
          <Image source={CHAT_USER_DEFAULT_PIC} style={styles.userIcon} />
          <View style={styles.ratingView}>
            <Text content={item.ratting} style={styles.userRattingText} />
          </View>
          <Text content={item.name} style={styles.playerNameStyle} />
        </View>
        {item.isSelected ? <RadioSelected /> : <RadioUnseleted />}
      </TouchableOpacity>
    );
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            content={'Labels.scramble.scrambleTitle'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge4}
            style={styles.setLoc}
          />

          <Text
            content={'Labels.scramble.tournamentA'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.setDesc}
          />
          <Text
            content={'Labels.scramble.playersLable'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
            style={styles.setDesc}
          />

          <FlatList
            data={getSelectedPlayers()}
            scrollEnabled={false}
            renderItem={renderSelectedPlayerList}
            keyExtractor={item => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsContainer}
          />

          <View style={styles.playersContainer}>
            <SearchBar
              searchText={currentSearchText}
              handleSearch={setCurrentSearchText}
              placeHolder={'Labels.scramble.searchPlayers'}
              autoFocus={false}
              isNumberAccept={true}
            />
            <Text
              content={'Labels.scramble.addFriends'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium5}
              style={styles.addFriend}
            />
            {filteredPlayers.length > Length.length0 ? (
              <FlatList
                data={filteredPlayers}
                renderItem={renderPlayerList}
                scrollEnabled={false}
                keyExtractor={item => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.cardsContainer}
              />
            ) : (
              <Text
                content={'Labels.scramble.didntFindPlayer'}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium5}
                style={styles.addFriend}
              />
            )}
          </View>
        </ScrollView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            style={styles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.BACK'}
            nextTitle={'Buttons.CREATE'}
            // role={checkNextButton()}
            onBackPress={() => goBack()}
            //   onNextPress={onClickNext}
            //   isNextDisable={isButtonDisabled}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default AddPlayers;
