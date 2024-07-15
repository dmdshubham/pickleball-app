import { View } from "react-native";
import CustomProgressBar from "../../../../../components/CustomProgressBar";
import CloseButton from "../../../../../components/Button/CloseButton";
import { styles } from './styles'
import { Steps } from "../../../../../constants/common";

const ProgressView = () => {
    return (
        <View style={styles.topView}>
            <View style={styles.stepperContainer}>
                <CustomProgressBar step={Steps.Step3} totalSteps={Steps.Step8} />
            </View>
            <CloseButton />
        </View>
    )
}

export default ProgressView