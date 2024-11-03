import { View } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import Text from '../Text';
import { Buttons, Labels } from '../../constants/labels';
import Button from '@components/Button';
import { ButtonRole, Color } from '@constants/common';
import ModalView from '@components/ModalView';

interface LocationModalProps {
  handleContinue: () => void;
}

const LocationGrantedPopup = ({ handleContinue }: LocationModalProps) => {
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.largePadding]}>
          <Text
            content={'Labels.onboarding.Location_Grated'}
            style={[globalStyles.primaryText, globalStyles.extraStyle]}
          />
          <Text
            content={'Labels.onboarding.Location_Grated_Desc'}
            style={[globalStyles.subHeading, globalStyles.marginBottom16]}
          />
          <Button
            color={Color.chineseBlack}
            title={'Buttons.CONTINUE'}
            role={ButtonRole.primary}
            onPress={handleContinue}
          />
        </View>
      </View>
    </ModalView>
  );
};

export default LocationGrantedPopup;
