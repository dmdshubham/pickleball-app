import React, { useState, useEffect } from 'react';
import { Color } from '../../../../constants/common';
import CustomProgressBar from '../../../../components/CustomProgressBar';
import { calculatePasswordStrength } from '../../../../utils/commonUtils';
import { styles } from './styles';
import { PasswordStrength, ProgressModes } from '../../../../enums/ENUM';
import Text from '@components/Text';

interface PasswordStrengthMeterProps {
  password: string;
}

const PasswordStrengthMeter = ({ password }: PasswordStrengthMeterProps) => {
  const [progress, setProgress] = useState(0);
  const [color, setColor] = useState(Color.dimGray);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const strength = calculatePasswordStrength(password);
    const strengthPercent = (strength / 5) * 100;

    setProgress(strengthPercent);
    setLabel(getStrengthLabel(strengthPercent));
    setColor(getStrengthColor(strengthPercent));
  }, [password]);

  const getStrengthLabel = (progress: number) => {
    if (progress <= 40) {
      return PasswordStrength.WEAK;
    } else if (progress <= 60) {
      return PasswordStrength.MODERATE;
    } else {
      return PasswordStrength.STRONG;
    }
  };

  const getStrengthColor = (progress: number) => {
    if (progress <= 40) {
      return Color.red;
    } else if (progress <= 60) {
      return Color.yellow;
    } else {
      return Color.green;
    }
  };

  return (
    <>
      {progress > 0 ? (
        <>
          <CustomProgressBar
            progress={progress}
            color={color}
            mode={ProgressModes.PROGRESSBAR}
            step={0}
          />
          <Text content={label} style={[styles.strengthText, { color }]} />
        </>
      ) : null}
    </>
  );
};

export default PasswordStrengthMeter;
