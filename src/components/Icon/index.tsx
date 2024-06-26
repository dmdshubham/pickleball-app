import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconsLibrary } from './iconsLibrary';
import { ButtonRole, Color, Dimension, IconSize } from '../../constants/common';
import { StyleSheet } from 'react-native';

interface IconProps {
    iconName: keyof typeof IconsLibrary;
    role?: ButtonRole
    color? : string
    size?: number
}

const Icon: React.FC<IconProps> = ({ iconName, role, color, size }) => {
  const icon = IconsLibrary[iconName];

  if (!icon) {
    return null;
  }

  return <FontAwesomeIcon icon={icon} color={color}
    style={styles.icon} size={size} />;
};

const styles = StyleSheet.create({
  icon: {
    marginRight: Dimension.xxxSmall2
  }
});

export default Icon;
