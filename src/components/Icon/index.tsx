import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconsLibrary } from './iconsLibrary';
import { ButtonRole, Color, Dimension, IconSize } from '../../constants';
import { StyleSheet } from 'react-native';

interface IconProps {
    iconName: keyof typeof IconsLibrary;
    role: ButtonRole
}

const Icon: React.FC<IconProps> = ({ iconName, role }) => {
  const icon = IconsLibrary[iconName];

  if (!icon) {
    return null;
  }

  return <FontAwesomeIcon icon={icon} color={role === ButtonRole.primary ? Color.black : Color.white}
    style={styles.icon} size={IconSize.large2} />;
};

const styles = StyleSheet.create({
  icon: {
    marginRight: Dimension.xxxSmall2
  }
});

export default Icon;
