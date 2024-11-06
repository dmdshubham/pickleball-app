import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ScrollView } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import SelectCourtsView from '../SelectCourtsView';
import SelectTimeView from '../SelectTimeView';
import { SetStatusCallbackProps } from '../SelectCourtsTimeView/Types/types';

const SetStatusAvailable = ({onSelectCourts, onTimeSelect, onSaveCourts, addedCourts}: SetStatusCallbackProps) => {

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.bottom80}>
      <Text
        content={Labels.setStatus.Let_Others_Know}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.setLoc}
      />
      <SelectCourtsView 
        onSelectCourts={onSelectCourts} 
        onSaveCourts={onSaveCourts}
        addedCourts={addedCourts}
      />
      <SelectTimeView onTimeSelect={onTimeSelect}/>
    </ScrollView>
  );
};

export default SetStatusAvailable;
