import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ScrollView, View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import SelectCourtsView from '../SelectCourtsView';
import SelectTimeView from '../SelectTimeView';

const SetStatusAvailable = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ScrollView style={styles.container}>
      <Text
        content={Labels.setStatus.Let_Others_Know}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.setLoc}
      />
      <SelectCourtsView />
      <SelectTimeView />
    </ScrollView>
  );
};

export default SetStatusAvailable;
