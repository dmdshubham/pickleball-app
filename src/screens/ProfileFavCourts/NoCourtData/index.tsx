import TextButtonRow from '@components/TextButtonRow';
import { Buttons, Labels } from '@constants/labels';
import React from 'react';

interface NoCortsDataProps {
  addCourtPress?: () => void;
}

const NoCourtData = ({ addCourtPress }: NoCortsDataProps) => {
  return (
    <TextButtonRow
      note={'Labels.onboarding.No_Court_Note'}
      buttonName={'Buttons.ADD_COURT'}
      onButtonPress={addCourtPress}
    />
  );
};

export default NoCourtData;
