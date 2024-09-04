import { View } from 'react-native';
import { styles } from './styles';
import CustomProgressBar from '@components/CustomProgressBar';
import CloseButton from '@components/Button/CloseButton';

interface ProgressViewProps {
  step: number;
  totalSteps: number;
}

const ProgressView = ({ step, totalSteps }: ProgressViewProps) => {
  return (
    <View style={styles.topView}>
      <View style={styles.stepperContainer}>
        <CustomProgressBar step={step} totalSteps={totalSteps} />
      </View>
      {step !== 1 ? <CloseButton /> : null}
    </View>
  );
};

export default ProgressView;
