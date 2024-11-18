import ModalView from '@components/ModalView';
import ProfileAvailability from '@screens/ProfileAvailability';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { AvailabilityProps } from '../../../types/common';

const AddAvailability = ({ fromAddAvailability, handleClose }: AvailabilityProps) => {

  return (
    <ModalView>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <ProfileAvailability fromAddAvailability={fromAddAvailability} handleClose={handleClose}/>
        </View>
      </View>
    </ModalView>
  );
};
export default AddAvailability;
