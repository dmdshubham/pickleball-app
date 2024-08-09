import { View } from "react-native"
import { styles } from './styles'
import CircleProfile from "../CircleProfile"
import Text from "@components/Text"
import { SavedGameProps } from "../types"
import { Labels } from "@constants/labels"

const GameScore = ({gameType, resultType}: SavedGameProps) => {
    return (
        <View style={styles.imgTextContent}>
            {gameType === 'singles' ? <CircleProfile /> : null}
            <Text
                content='You'
                style={styles.nameText} />
            <Text
                content={resultType === 'winner' ? Labels.savedGames.winner : null}
                style={styles.winnerText} />
        </View>
    )
}

export default GameScore