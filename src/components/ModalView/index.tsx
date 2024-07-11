import { Modal } from 'react-native';

const ModalView = ({children}: any) => (
  <Modal
    animationType="slide"
    transparent={true}
    visible={true}
  >
    {children}
  </Modal>
);

export default ModalView;
