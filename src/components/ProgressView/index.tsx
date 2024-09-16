import { View } from 'react-native';
import { styles } from './styles';
import CustomProgressBar from '@components/CustomProgressBar';
import CloseButton from '@components/Button/CloseButton';

interface ProgressViewProps {
  step: number;
  totalSteps: number;
  stepCount?: boolean;
  style?: object;
}

const ProgressView = ({
  step,
  totalSteps,
  stepCount,
  style,
}: ProgressViewProps) => {
  return (
    <View style={styles.topView}>
      <View style={[styles.stepperContainer, style]}>
        <CustomProgressBar step={step} totalSteps={totalSteps} />
      </View>
      {stepCount ? null : step !== 1 ? <CloseButton /> : null}
    </View>
  );
};

export default ProgressView;
