import React, { useState } from 'react';
import { View, FlatList, Image } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { gamesResults } from '../../../data/DummyDataList';
import Text from '@components/Text';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import TextWrapper from '@components/TextWrapper';
import { navigate } from '@utils/navUtils';
import { GAME_RESULTS } from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { GameResult } from '@enums/ENUM';
import { GameCardProps } from './types';

const GamesListScreen = () => {
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState<string>(
    GameResult.RECORDED,
  );

  const GameCard = ({ item }: GameCardProps) => {
    return (
      <View style={[globalStyles.flex1, styles.container]}>
        <View style={styles.card}>
          <Text content={item.date} style={styles.date} />
          <Text content={item.time} style={styles.time} />
          <Text content={item.location} style={styles.location} />
          <View style={styles.devider} />
          <View style={styles.matchDetails}>
            <View>
              {item.team1.map(i => {
                return (
                  <View style={styles.team}>
                    <Image
                      style={styles.userIconStyle}
                      source={CHAT_USER_DEFAULT_PIC}
                    />
                    <Text content={i.player} style={styles.playerName} />
                  </View>
                );
              })}
            </View>
            {selectedOption == GameResult.PENDING ? (
              <Button
                width={Percentages.percent48}
                title={t('Labels.contacts.recordResults')}
                role={ButtonRole.primary}
                color={Color.white}
                titleStyle={styles.fontMedium1}
                onPress={() => navigate(GAME_RESULTS)}
              />
            ) : (
              <View style={styles.scoreContainer}>
                <View style={styles.scoreView}>
                  <Text content={item.score.team1} style={styles.score} />
                </View>
                <Text content={'-'} style={styles.scoreDivider} />
                <View style={styles.scoreView}>
                  <Text content={item.score.team2} style={styles.score} />
                </View>
              </View>
            )}
            <View>
              {item.team2.map(i => {
                return (
                  <View key={i?.player} style={styles.team}>
                    <Image
                      style={styles.userIconStyle}
                      source={CHAT_USER_DEFAULT_PIC}
                    />
                    <Text content={i?.player} style={styles.playerName} />
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Commented code as per Nick Suggestion. PG-2183 */}
      {/* <View style={styles.buttonContainer}>
        <Button
          width={Percentages.percent48}
          title={t('Labels.contacts.resultsRecorded')}
          role={
            selectedOption == GameResult.RECORDED
              ? ButtonRole.primary
              : ButtonRole.transparentContainerYellow
          }
          color={Color.white}
          titleStyle={styles.fontSmall14}
          onPress={() => setSelectedOption(GameResult.RECORDED)}
        />
        <TextWrapper style={styles.spacing16} />

        <Button
          width={Percentages.percent48}
          title={t('Labels.contacts.resultsPending')}
          role={
            selectedOption == GameResult.PENDING
              ? ButtonRole.primary
              : ButtonRole.transparentContainerYellow
          }
          color={Color.white}
          titleStyle={styles.fontSmall14}
          onPress={() => setSelectedOption(GameResult.PENDING)}
        />
      </View> */}
      <FlatList
        data={gamesResults}
        extraData={gamesResults}
        renderItem={GameCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default GamesListScreen;
