import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SignupEmail from '../../../src/modules/authentication/signup/SignupEmail';
import { useNavigation } from '@react-navigation/native';
import { SIGNUP_ACCOUNT_EXIST, SIGNUP_PASSWORD } from '../../../src/constants/screens';

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

describe('SignupEmail Screen', () => {
  it('renders correctly', () => {
    const { toJSON } = render(<SignupEmail />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('navigates to SIGNUP_PASSWORD when email is not exist', () => {
    const navigate = jest.fn();
    useNavigation.mockReturnValue({ navigate });

    const { getByPlaceholderText, getByText } = render(<SignupEmail />);
    fireEvent.changeText(getByPlaceholderText('enter email'), 'test@example.com');
    fireEvent.press(getByText('Continue'));

    expect(navigate).toHaveBeenCalledWith(SIGNUP_PASSWORD);
  });

  it('navigates to SIGNUP_ACCOUNT_EXIST when email is exist', () => {
    const navigate = jest.fn();
    useNavigation.mockReturnValue({ navigate });

    const { getByText } = render(<SignupEmail />);
    fireEvent.press(getByText('Continue'));

    expect(navigate).toHaveBeenCalledWith(SIGNUP_ACCOUNT_EXIST, { email: 'sagarc@pickleball.com' });
  });
});

