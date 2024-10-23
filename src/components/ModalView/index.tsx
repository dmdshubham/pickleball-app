import { Modal } from 'react-native';
import { ANIMATION_TYPE } from '@constants/enum';
import { ModalViewProps } from '../../types/common';

const ModalView = ({
  children,
  fromSignup = false,
  transparent = true,
  visible = true,
  ...props
}: ModalViewProps) => (
  <Modal
    animationType={fromSignup ? ANIMATION_TYPE.NONE : ANIMATION_TYPE.SLIDE}
    transparent={transparent}
    visible={visible}
    {...props}
    >
    {children}
  </Modal>
);

export default ModalView;
