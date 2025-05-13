import { View } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import Text from '../Text';
import { Buttons, Labels } from '../../constants/labels';
import { ReactNode } from 'react';
import OnboardingFooter from '../Footer/Onboarding';
import { Chat, Map, Singles } from '../../assets/images';
import ModalView from '@components/ModalView';
import { Color, Spacing } from '@constants/common';

interface LocationModalProps {
  handleMayBeLater: () => void;
  handleAllow: () => void;
}

const LocationModal = ({
  handleMayBeLater,
  handleAllow,
}: LocationModalProps) => {
  const renderPoints = (text: string, image: ReactNode) => {
    return (
      <View style={[globalStyles.points, globalStyles.marginBottom11]}>
        {image}
        <Text
          content={text}
          style={[globalStyles.normalText, globalStyles.marfinLeft8]}
        />
      </View>
    );
  };

  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View
          style={[
            globalStyles.modalView,
            globalStyles.largePadding,
            globalStyles.bottomLargePadding,
          ]}>
          <Text
            content={'Labels.onboarding.Allow_Access_To_Your_Location'}
            style={[globalStyles.primaryText, globalStyles.extraStyle]}
          />
          <Text
            content={'Labels.onboarding.Without_Location_Access'}
            style={[globalStyles.subHeading, globalStyles.marginBottom16]}
          />
          <Text
            content={'Labels.onboarding.We_Use_Your_Location'}
            style={[globalStyles.header2, globalStyles.marginBottom11]}
          />
          {renderPoints('Labels.onboarding.Find_Games_Near', <Singles />)}
          {renderPoints('Labels.onboarding.Find_Courts_Near', <Map />)}
          {renderPoints('Labels.onboarding.Find_Groups_Chats_Near', <Chat />)}
        </View>
        <OnboardingFooter
          backTitle={'Buttons.MAY_BE_LATER'}
          nextTitle={'Buttons.ALLOW'}
          onBackPress={handleMayBeLater}
          onNextPress={handleAllow}
          style={globalStyles.bgBlack}
        />
      </View>
    </ModalView>
  );
};

export default LocationModal;
