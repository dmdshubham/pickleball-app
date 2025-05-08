import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { createGroupStyles } from './styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Steps } from '@constants/common';
import CreateNewGroup from './CreateNewGroup';
import ChooseFavCourt from './ChooseCourt';
import GameInvite from '@screens/GameInvite';
import { CreateGroupParamsProps } from './types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { postCreateGroup } from '@redux/reducers/createGroupSlice';
import { Status } from '@enums/ENUM';
import { navigate } from '@utils/navUtils';
import * as Screens from '@constants/screens';

const CreateGroup = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [currentStep, setCurrentStep] = useState<number>(Steps.Step1);
  const [loading, setLoading] = useState<boolean>(false);
  const [joiningCode, setJoiningCode] = useState<string>('');
  const [createGroupParams, setCreateGroupParams] =
    useState<CreateGroupParamsProps>({
      group_name: '',
      group_description: '',
      group_image: '',
      skill_min_level: 0,
      skill_max_level: 0,
      is_private: true,
      game_formats_id: [],
      locations: [],
    });

  const _handleInviteBackPress = useCallback(() => {
    navigate(Screens.HOME_FEED);
  }, [navigate]);

  const _handleGroupCreate = useCallback(() => {
    setLoading(true);
    dispatch(postCreateGroup(createGroupParams))
      .then(res => {
        if (res.meta.requestStatus === Status.FULLFILLED) {
          setCurrentStep(Steps.Step3);
          setJoiningCode(res?.payload?.joining_code ?? '');
        }
      })
      .finally(() => setLoading(false));
  }, [dispatch, createGroupParams]);

  const renderStepContent = () => {
    switch (currentStep) {
      case Steps.Step1:
        return (
          <CreateNewGroup
            setPageValues={val =>
              setCreateGroupParams(prevData => ({
                ...prevData,
                ...val,
                skill_min_level: parseFloat(val.skill_min_level),
                skill_max_level: parseFloat(val.skill_max_level),
              }))
            }
            setCurrentStep={setCurrentStep}
            preselectedValue={createGroupParams}
          />
        );
      case Steps.Step2:
        return (
          <ChooseFavCourt
            setSelectCourtValues={val =>
              setCreateGroupParams(prevData => ({
                ...prevData,
                ...val,
              }))
            }
            setCurrentStep={setCurrentStep}
            onPressNext={_handleGroupCreate}
          />
        );
      case Steps.Step3:
        return (
          <GameInvite
            onCreateGroup={() => setCurrentStep(Steps.Step1)}
            onPressCancle={_handleInviteBackPress}
            isGroupCreate
            joiningCode={joiningCode}
          />
        );
      default:
        break;
    }
  };

  return (
    <CommonSafeAreaView style={createGroupStyles.safeAreaContainer}>
      <View style={createGroupStyles.container}>{renderStepContent()}</View>
      <ActivityIndicatorComponent visible={loading} />
    </CommonSafeAreaView>
  );
};

export default CreateGroup;
