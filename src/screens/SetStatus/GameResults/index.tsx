import React, { useState } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import TabHeader from '@components/TabHeader';
import { styles } from './styles';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SET_STATUS, SAVED_GAMES } from '@constants/screens';
import OnboardingFooter from '@components/Footer/Onboarding';
import StepHeader from '@components/StepHeader';
import globalStyles from '@styles/globalStyles';
import RenderScoreBoard from './RenderScoreBoard';
import { ProfileEdit } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const GameResults = () => {
  const [tabName, setTab] = useState(Labels.setStatus.Singles);
  const [yourName, setYourName] = useState('');
  const [opponentName, setOpponentName] = useState('');
  const [yourScore, setYourScore] = useState('');
  const [opponentScore, setOpponentScore] = useState('');
  const [yourRating, setYourRating] = useState('');
  const [opponentRating, setOpponentRating] = useState('');
  const [secondPlayerName, setSecondPlayerName] = useState('');
  const [SecondPlayerRating, setSecondPlayerRating] = useState('');
  const [opponentSecondPlayerName, setOpponentSecondPlayerName] = useState('');
  const [opponentSecondPlayerRating, setOpponentSecondPlayerRating] = useState(
    Placeholders.PLACEHOLDER_ZERO,
  );

  const navigation = useNavigation<NavigationProp>();

  const tabItemPress = (itemName: string) => setTab(itemName);

  const notAvailableView = () => {
    return (
      <Text
        content={'Labels.setStatus.You_Not_Looking'}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium1}
        style={styles.youNotLooking}
      />
    );
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <StepHeader heading={'Labels.setStatus.Game_Results'} />
          <Text
            content={'Labels.setStatus.Game_Format'}
            style={globalStyles.header2}
          />
          <Text
            content={'Labels.setStatus.Game_Format_Description'}
            style={globalStyles.secondaryText}
          />
          <ScrollView
            contentContainerStyle={styles.paddingBottom80}
            showsVerticalScrollIndicator={false}>
            <TabHeader
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress}
              screenName={SET_STATUS}
              isDualButtonLayout={true}
              tabHeaders={[
                'Labels.setStatus.Singles',
                'Labels.setStatus.Doubles',
              ]}
            />
            <Text
              content={'Labels.setStatus.Game_Results'}
              style={[globalStyles.header2, globalStyles.marginTop24]}
            />
            <Text
              content={'Labels.setStatus.Record_Your_Results'}
              style={globalStyles.secondaryText}
            />
            <Text
              content={'Labels.setStatus.Scores'}
              style={[
                styles.scoresTxt,
                globalStyles.marginTop24,
                globalStyles.marginBottom8,
              ]}
            />

            <RenderScoreBoard
              player1Heading={'Labels.setStatus.You'}
              player1Value={yourScore}
              player1RatingHeading={'Labels.setStatus.Opponent'}
              player1RatingValue={opponentScore}
              player1Placeholder={'Placeholders.PLACEHOLDER_ZERO'}
              player1RatingPlaceholder={'Placeholders.PLACEHOLDER_ZERO'}
              onTextChangeLeft={(text: string) => setYourScore(text)}
              onTextChangeRight={(text: string) => setOpponentScore(text)}
            />
            <RenderScoreBoard
              player1Heading={
                tabName == Labels.setStatus.Doubles
                  ? 'Labels.setStatus.Player_1'
                  : 'Labels.setStatus.Your_Name'
              }
              player1Value={yourName}
              player1RatingHeading={'Labels.setStatus.Rating'}
              player1RatingValue={yourRating}
              player1Placeholder={'Labels.setStatus.Enter_Name'}
              player1RatingPlaceholder={'Placeholders.RATINGS'}
              onTextChangeLeft={(text: string) => setYourName(text)}
              onTextChangeRight={(text: string) => setYourRating(text)}
              onChangeSecondPlayerRating={(text: string) =>
                setSecondPlayerRating(text)
              }
              onChangeSecondPlayerName={(text: string) =>
                setSecondPlayerName(text)
              }
              isRating={true}
              isDouble={tabName == 'Labels.setStatus.Doubles'}
              teamName={'Labels.setStatus.Team_One'}
              player2Name={secondPlayerName}
              player2Heading={'Labels.setStatus.Player_2'}
              player2RatingHeading={'Labels.setStatus.Rating'}
              player2RatingValue={SecondPlayerRating}
              player2RatingPlaceholder={'Placeholders.RATINGS'}
            />
            <RenderScoreBoard
              player1Heading={
                tabName == Labels.setStatus.Doubles
                  ? 'Labels.setStatus.Player_1'
                  : 'Labels.setStatus.Opponents_Name'
              }
              player1Value={opponentName}
              player1RatingHeading={'Labels.setStatus.Rating'}
              player1RatingValue={opponentRating}
              player1Placeholder={'Labels.setStatus.Enter_Name'}
              player1RatingPlaceholder={'Placeholders.RATINGS'}
              onTextChangeLeft={(text: string) => setOpponentName(text)}
              onTextChangeRight={(text: string) => setOpponentRating(text)}
              onChangeSecondPlayerRating={(text: string) =>
                setOpponentSecondPlayerRating(text)
              }
              onChangeSecondPlayerName={(text: string) =>
                setOpponentSecondPlayerName(text)
              }
              isRating={true}
              isDouble={tabName == Labels.setStatus.Doubles}
              teamName={'Labels.setStatus.Team_Two'}
              player2Name={opponentSecondPlayerName}
              player2Heading={'Labels.setStatus.Player_2'}
              player2RatingPlaceholder={'Placeholders.RATINGS'}
              player2RatingHeading={'Labels.setStatus.Rating'}
              player2RatingValue={opponentSecondPlayerRating}
            />
            <View style={styles.editView}>
              <View>
                <Text
                  content={'Labels.setStatus.Game_Time'}
                  style={styles.headingTxt}
                />
                <Text content={'32:15'} style={styles.gameTime} />
              </View>
              <TouchableOpacity style={styles.profileEdit}>
                <ProfileEdit />
              </TouchableOpacity>
            </View>
          </ScrollView>
          <OnboardingFooter
            coverFullWidth={true}
            backTitle={'Buttons.BACK'}
            nextTitle={'Buttons.SAVE'}
            onBackPress={() => navigation.goBack()}
            onNextPress={() => navigation.navigate(SAVED_GAMES)}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default GameResults;
