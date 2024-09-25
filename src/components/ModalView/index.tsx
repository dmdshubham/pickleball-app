import { Modal } from 'react-native';

const ModalView = ({ children, fromSignup }: any) => (
  <Modal
    animationType={fromSignup ? 'none' : 'slide'}
    transparent={true}
    visible={true}>
    {children}
  </Modal>
);

export default ModalView;
