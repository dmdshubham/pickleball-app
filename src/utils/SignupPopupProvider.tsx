import React, { createContext, useCallback, useContext, useState } from 'react';
import { Modal } from 'react-native';
import SignUpModal from '@components/SignUpModal'; // Your actual modal component

interface SignUpModalContextType {
  showSignUpModal: () => void;
  hideSignUpModal: () => void;
}

const SignUpModalContext = createContext<SignUpModalContextType | undefined>(
  undefined,
);

let externalShowModal: (() => void) | null = null;

export const SignupPopupProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [visible, setVisible] = useState(false);

  const showSignUpModal = useCallback(() => {
    setVisible(true);
  }, []);

  const hideSignUpModal = useCallback(() => {
    setVisible(false);
  }, []);

  // Expose to external static function
  externalShowModal = showSignUpModal;

  return (
    <SignUpModalContext.Provider value={{ showSignUpModal, hideSignUpModal }}>
      {children}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={hideSignUpModal}>
        <SignUpModal
          handleClose={hideSignUpModal}
          handleSignUp={hideSignUpModal}
        />
      </Modal>
    </SignUpModalContext.Provider>
  );
};

// Static function to call from anywhere
export const ShowGlobalSignUpModal = (): void => {
  if (externalShowModal) {
    externalShowModal();
  }
};
