import React from 'react';
import { render } from '@testing-library/react-native';
import SignupSuccess from '../../../src/modules/Authentication/Signup/SignupSuccess';

describe('<SignupSuccess />', () => {
  it('matches snapshot', () => {
    const { toJSON } = render(<SignupSuccess />);
    expect(toJSON()).toMatchSnapshot();
  });
});