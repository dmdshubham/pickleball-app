import TextButtonRow from '@components/TextButtonRow';
import { Buttons, Labels } from '@constants/labels';
import React from 'react';

const NoCourtData = () => {
  return (
    <TextButtonRow 
        note={Labels.onboarding.No_Court_Note} 
        buttonName={Buttons.ADD_COURT}
    />
  )
}

export default NoCourtData;
