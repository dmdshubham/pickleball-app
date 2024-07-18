import { View } from 'react-native';
import CustomProgressBar from '../../../../../components/CustomProgressBar';
import CloseButton from '../../../../../components/Button/CloseButton';
import { styles } from './styles';
import { Steps } from '../../../../../constants/common';

interface ProgressViewProps {
  step: number,
  totalSteps: number
}

const ProgressView = ({step, totalSteps}: ProgressViewProps) => {
  return (
    <View style={styles.topView}>
      <View style={styles.stepperContainer}>
        <CustomProgressBar step={step} totalSteps={totalSteps} />
      </View>
      <CloseButton />
    </View>
  );
};

export default ProgressView;
