import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconsLibrary } from './iconsLibrary';
import { ButtonRole } from '../../constants/common';

interface IconProps {
  iconName: keyof typeof IconsLibrary;
  role?: ButtonRole
  color?: string
  size?: number
}

const Icon: React.FC<IconProps> = ({ iconName, role, color, size }) => {

  return <FontAwesomeIcon
    icon={iconName}
    color={color}
    size={size} />;
};

export default Icon;
