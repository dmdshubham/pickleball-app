import Card from '@components/Card';
import { styles } from './styles';
import RenderCard from './RenderCard';
import { View } from 'react-native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';

interface RenderScoreBoardProps {
  player1Heading: string;
  player1Placeholder: string;
  player1RatingHeading: string;
  player1RatingValue: string;
  placeholderRight: string;
  onTextChangeLeft: (text: string) => void;
  onTextChangeRight: (text: string) => void;
  isRating?: boolean;
  isDouble?: boolean;
  teamName: string;
  player2Name: string;
  player2Heading: string;
  player2RatingValue: string;
  onChangeSecondPlayerName: (text: string) => void;
  onChangeSecondPlayerRating: (text: string) => void;
  player1RatingPlaceholder: string;
  player1Value: string;
  player2RatingHeading: string;
  player2RatingPlaceholder?: string;
}

const RenderScoreBoard = ({
  player1Heading,
  player1Placeholder,
  player1RatingHeading,
  player1RatingValue,
  placeholderRight,
  onTextChangeLeft,
  onTextChangeRight,
  isRating = false,
  isDouble = false,
  teamName,
  player2Name,
  player2Heading,
  player2RatingValue,
  onChangeSecondPlayerName,
  onChangeSecondPlayerRating,
  player1RatingPlaceholder,
  player1Value,
  player2RatingHeading,
  player2RatingPlaceholder,
}: RenderScoreBoardProps) => {
  return (
    <View>
      {isDouble ? (
        <Text
          content={teamName}
          style={[styles.scoresTxt, globalStyles.marginBottom8]}
        />
      ) : null}
      <Card cardStyle={styles.cardStyle}>
        <View style={styles.editView}>
          <RenderCard
            heading={player1Heading}
            value={player1Value}
            placeholder={player1Placeholder}
            onTextChange={onTextChangeLeft}
          />
          <RenderCard
            heading={player1RatingHeading}
            value={player1RatingValue}
            placeholder={player1RatingPlaceholder}
            onTextChange={onTextChangeRight}
            isRating={isRating}
          />
        </View>
        {isDouble ? (
          <View style={styles.editView}>
            <RenderCard
              heading={player2Heading}
              value={player2Name}
              placeholder={player1Placeholder}
              onTextChange={onChangeSecondPlayerName}
            />
            <RenderCard
              heading={player2RatingHeading}
              value={player2RatingValue}
              placeholder={player2RatingPlaceholder}
              onTextChange={onChangeSecondPlayerRating}
              isRating={isRating}
            />
          </View>
        ) : null}
      </Card>
    </View>
  );
};
export default RenderScoreBoard;
