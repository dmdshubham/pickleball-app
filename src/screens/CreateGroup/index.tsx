import React, { useState } from 'react';
import { View } from 'react-native';
import { createGroupStyles } from './styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Steps } from '@constants/common';
import CreateNewGroup from './CreateNewGroup';
import ChooseFavCourt from './ChooseCourt';

const CreateGroup = () => {
  const [currentStep, setCurrentStep] = useState<number>(Steps.Step1);

  const renderStepContent = () => {
    switch (currentStep) {
      case Steps.Step1:
        return <CreateNewGroup setCurrentStep={setCurrentStep} />;
      case Steps.Step2:
        return <ChooseFavCourt setCurrentStep={setCurrentStep} />;
      case Steps.Step3:
        return null;
      default:
        break;
    }
  };

  return (
    <CommonSafeAreaView style={createGroupStyles.safeAreaContainer}>
      <View style={createGroupStyles.container}>
        {renderStepContent()}
      </View>
    </CommonSafeAreaView>
  );
};

export default CreateGroup;
