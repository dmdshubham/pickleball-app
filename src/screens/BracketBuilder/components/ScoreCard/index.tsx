import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { Color, Spacing } from '@constants/common';
import Text from '@components/Text';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import MoreIcon from '@assets/images/moreIcon';
import { ScoreCardProps } from '@screens/BracketBuilder/types';
import AbsoluteOptions from '@screens/BracketBuilder/components/AbsoluteOptions';
import { ScoreCardOptionsData } from '../../../../data/DummyDataList';
import { BracketBuilderEnum } from '@enums/ENUM';

type ScoreCardComponentProps = {
  item: ScoreCardProps;
  onClickCancelGame: () => void;
};

const ScoreCard: React.FC<ScoreCardComponentProps> = ({
  item,
  onClickCancelGame,
}) => {
  const [showOptions, setShowOptions] = useState(false);

  const onClickMenuItem = (id: number) => {
    if (id == 0) {
      onClickCancelGame();
      setShowOptions(false);
    }
  };

  return (
    <>
      <TouchableWithoutFeedback onPress={() => setShowOptions(false)}>
        <View style={[globalStyles.flex1, { marginTop: Spacing.xLarge2 }]}>
          <View style={styles.card}>
            <View style={[styles.scoreContainer]}>
              <View style={styles.scoreView}>
                <Text content={item.totalScore.team1} style={styles.score} />
              </View>
              <Text content={'-'} style={styles.scoreDivider} />
              <View style={styles.scoreView}>
                <Text content={item.totalScore.team2} style={styles.score} />
              </View>
            </View>
            <View style={styles.scoreViewHeader}>
              <Text content={item?.match} style={styles.scoreTitle} />
              <TouchableOpacity onPress={() => setShowOptions(!showOptions)}>
                <MoreIcon color={Color.arcticLime} />
              </TouchableOpacity>
            </View>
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

              <View>
                {item?.score.map(i => {
                  return (
                    <View style={styles.internalScoreContainer}>
                      <Text
                        content={i.team1}
                        style={[
                          styles.internalScorText,
                          i.team1 == BracketBuilderEnum.SCORE_11
                            ? { color: Color.arcticLime }
                            : { color: Color.white },
                        ]}
                      />
                      <Text
                        content={' - '}
                        style={styles.internalScoreDevider}
                      />
                      <Text
                        content={i.team2}
                        style={[
                          styles.internalScorText,
                          i.team2 == BracketBuilderEnum.SCORE_11
                            ? { color: Color.arcticLime }
                            : { color: Color.white },
                        ]}
                      />
                    </View>
                  );
                })}
              </View>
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
      </TouchableWithoutFeedback>
      {showOptions ? (
        <AbsoluteOptions
          data={ScoreCardOptionsData}
          isVisible={showOptions}
          onClickMenuItem={id => onClickMenuItem(id)}
          style={styles.absoluteViewStyle}
        />
      ) : null}
    </>
  );
};

export default ScoreCard;
