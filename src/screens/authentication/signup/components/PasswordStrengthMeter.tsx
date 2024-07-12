import React, { useState, useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import { Alignment, Color, FontWeight } from '../../../../constants/common';
import CustomProgressBar, { ProgressModes } from '../../../../components/CustomProgressBar';

interface PasswordStrengthMeterProps {
  password: string;
}

enum PasswordStrength {
  Weak = 'Weak',
  Moderate = 'Moderate',
  Strong = 'Strong',
}

const PasswordStrengthMeter = ({ password }: PasswordStrengthMeterProps) => {
  const [progress, setProgress] = useState(0);
  const [color, setColor] = useState(Color.dimGray);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const calculatePasswordStrength = (password: string) => {
      let strength = 0;
      if (password.length > 5) strength += 1;
      if (password.length > 10) strength += 1;
      if (/[A-Z]/.test(password)) strength += 1;
      if (/[0-9]/.test(password)) strength += 1;
      if (/[^A-Za-z0-9]/.test(password)) strength += 1;
      return strength;
    };

    const strength = calculatePasswordStrength(password);
    const strengthPercent = (strength / 5) * 100;

    setProgress(strengthPercent);
    setLabel(getStrengthLabel(strengthPercent));
    setColor(getStrengthColor(strengthPercent));
  }, [password]);

  const getStrengthLabel = (progress: number) => {
    if (progress <= 40) {
      return PasswordStrength.Weak;
    } else if (progress <= 60) {
      return PasswordStrength.Moderate;
    } else {
      return PasswordStrength.Strong;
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
          <CustomProgressBar progress={progress} color={color} mode={ProgressModes.ProgressBar} step={0} />
          <Text style={[styles.strengthText, { color }]}>{label}</Text>
        </>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  strengthText: {
    textAlign: Alignment.right,
    fontWeight: FontWeight.bold,
  },
});

export default PasswordStrengthMeter;
