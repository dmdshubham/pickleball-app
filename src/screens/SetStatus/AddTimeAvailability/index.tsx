import ModalView from '@components/ModalView';
import ProfileAvailability from '@screens/ProfileAvailability';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { AvailabilityProps } from '../../../types/common';

const AddAvailability = ({
  fromAddAvailability,
  handleClose,
}: AvailabilityProps) => {
  return (
    <ProfileAvailability
      fromAddAvailability={fromAddAvailability}
      handleClose={handleClose}
    />
  );
};
export default AddAvailability;
