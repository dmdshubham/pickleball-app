import React, { createContext, useCallback, useContext, useState } from 'react';
import { Modal } from 'react-native';
import SignUpModal from '@components/SignUpModal'; // Your actual modal component
import GlobalToastWith2Buttons from '@components/GlobalToastWith2Buttons';

interface SignUpModalContextType {
  showSignUpModal: (isInvitePlayer?: boolean) => void;
  hideSignUpModal: () => void;
  isInvitePlayer: boolean;
}

const SignUpModalContext = createContext<SignUpModalContextType | undefined>(
  undefined,
);

let externalShowModal: ((isInvitePlayer?: boolean) => void) | null = null;

export const SignupPopupProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [visible, setVisible] = useState(false);
  const [isInvitePlayer, setIsInvitePlayer] = useState(false);

  const showSignUpModal = useCallback((isInvitePlayerParam?: boolean) => {
    setIsInvitePlayer(isInvitePlayerParam || false);
    setVisible(true);
  }, []);

  const hideSignUpModal = useCallback(() => {
    setVisible(false);
  }, []);

  // Expose to external static function
  externalShowModal = showSignUpModal;

  return (
    <SignUpModalContext.Provider
      value={{ showSignUpModal, hideSignUpModal, isInvitePlayer }}>
      {children}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={hideSignUpModal}>
        {isInvitePlayer ? (
          <GlobalToastWith2Buttons handleClose={hideSignUpModal} />
        ) : (
          <SignUpModal
            handleClose={hideSignUpModal}
            handleSignUp={hideSignUpModal}
          />
        )}
      </Modal>
    </SignUpModalContext.Provider>
  );
};

// Static function to call from anywhere
export const ShowGlobalSignUpModal = (isInvitePlayer?: boolean): void => {
  if (externalShowModal) {
    externalShowModal(isInvitePlayer);
  }
};
