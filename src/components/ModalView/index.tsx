import { ANIMATION_TYPE } from '@constants/enum';
import { Modal } from 'react-native';

const ModalView = ({ children, fromSignup }: any) => (
  <Modal
    animationType={fromSignup ? ANIMATION_TYPE.NONE : ANIMATION_TYPE.SLIDE}
    transparent={true}
    visible={true}>
    {children}
  </Modal>
);

export default ModalView;
