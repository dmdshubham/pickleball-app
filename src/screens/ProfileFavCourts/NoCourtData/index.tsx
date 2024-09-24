import TextButtonRow from '@components/TextButtonRow';
import { Buttons, Labels } from '@constants/labels';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import React from 'react';

const NoCourtData = () => {
  return (
    <TextButtonRow
      note={Labels.onboarding.No_Court_Note}
      buttonName={Buttons.ADD_COURT}
      onButtonPress={() =>
        navigate(ADD_COURT_NAVIGATOR, {
          screen: ADD_NEW_COURT,
        })
      }
    />
  );
};

export default NoCourtData;
