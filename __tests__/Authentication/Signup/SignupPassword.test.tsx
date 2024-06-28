import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SignupPassword from '../../../src/modules/Authentication/Signup/SignupPassword'
import { Buttons, Placeholders } from '../../../src/constants/labels';
import { SIGNUP_SUCCESS } from '../../../src/constants/screens';
import { useNavigation } from '@react-navigation/native';


jest.mock('@react-navigation/native', () => ({
    useNavigation: jest.fn(),
  }));

describe('<SignupPassword />', () => {
  it('renders correctly', () => {
    render(<SignupPassword />);
  });

  it('navigates to signup success screen on password match', () => {
    const navigate = jest.fn();
    useNavigation.mockReturnValue({ navigate });

    const { getByPlaceholderText, getByText } = render(<SignupPassword />);
    const passwordInput = getByPlaceholderText(Placeholders.ENTER_PASSWORD);
    const confirmPasswordInput = getByPlaceholderText(Placeholders.CONFIRM_PASS);
    const continueButton = getByText(Buttons.CONTINUE);
  
    fireEvent.changeText(passwordInput, 'test123');
    fireEvent.changeText(confirmPasswordInput, 'test123');
    fireEvent.press(continueButton);
  
    expect(navigate).toHaveBeenCalledWith(SIGNUP_SUCCESS);
  });

  it('displays error message on password mismatch', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<SignupPassword />);
    const passwordInput = getByPlaceholderText(Placeholders.ENTER_PASSWORD);
    const confirmPasswordInput = getByPlaceholderText(Placeholders.CONFIRM_PASS);
    const continueButton = getByText(Buttons.CONTINUE);
  
    fireEvent.changeText(passwordInput, 'test123');
    fireEvent.changeText(confirmPasswordInput, 'test456');
    fireEvent.press(continueButton);
  
    expect(queryByText("Your passwords don't match")).not.toBeNull();
  });
});
