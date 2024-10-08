import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ScrollView } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import SelectCourtsView from '../SelectCourtsView';
import SelectTimeView from '../SelectTimeView';

const SetStatusAvailable = ({onSelectCourts, onTimeSelect}) => {

  return (
    <ScrollView style={styles.container}>
      <Text
        content={Labels.setStatus.Let_Others_Know}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.setLoc}
      />
      <SelectCourtsView onSelectCourts={onSelectCourts} onTimeSelect={onTimeSelect}/>
      <SelectTimeView />
    </ScrollView>
  );
};

export default SetStatusAvailable;
