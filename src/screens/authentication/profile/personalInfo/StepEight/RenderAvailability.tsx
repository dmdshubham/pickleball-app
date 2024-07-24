import { PlusYellow } from '@assets/images';
import Button from '@components/Button';
import Text from '@components/Text';
import { ButtonRole, Color, Fonts, FontSizes, Percentages } from '@constants/common';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';

const RenderAvailability = (title: string) => {
  const handleAvailability = () => {
    // will raise separate PR for this 
  };
  return (
    <View style={globalStyles.marginTop16}>
      <Text content={title} fontFamily={Fonts.workSansMedium} fontSize={FontSizes.fontMedium5} style={globalStyles.marginBottom8}/>
      <Button
        width={Percentages.hundred}
        title={Labels.availability.Add_Availability}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        sideImageComponent={<PlusYellow/>}
        onPress={handleAvailability}
      />
    </View>
  );
};
   
export default RenderAvailability;
