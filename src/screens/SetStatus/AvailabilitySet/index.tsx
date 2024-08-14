import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { BG_SUCCESS_IMAGE } from '@assets/images';
import Text from '@components/Text';
import { Buttons, Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import Button from '@components/Button';
import { ButtonRole } from '@constants/common';
import ImageBackground from '@components/ImageBackground';
import { FlatList } from 'react-native-gesture-handler';
import CourtName from '../../../data/courtName.json';
import DayTime from '../../../data/dayAndTime.json';
import { RenderCourtList } from './RenderCourtList';
import { RenderDayTime } from './RenderDayTime';
import { HOME_FEED } from '@constants/screens';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const AvailabilitySet = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ImageBackground image={BG_SUCCESS_IMAGE}>
      <View style={styles.modalUpperView}>
        <View style={styles.modalView}>
          <Text
            content={Labels.setStatus.Your_Availability_Header}
            style={globalStyles.primaryText}
          />
          <Text content={Labels.setStatus.Courts} style={styles.courtTxt} />
          <FlatList
            data={CourtName}
            style={globalStyles.marginTop8}
            renderItem={({ item }) => RenderCourtList(item)}
            keyExtractor={({ index }: { index: number }) => index.toString()}
          />
          <Text content={Labels.setStatus.Days_Times} style={styles.courtTxt} />
          <FlatList
            data={DayTime}
            style={globalStyles.marginTop8}
            renderItem={({ item }) => RenderDayTime(item)}
            keyExtractor={({ index }: { index: number }) => index.toString()}
          />
        </View>

        <Button
          onPress={() => navigation.navigate(HOME_FEED)}
          title={Buttons.CONTINUE}
          role={ButtonRole.primary}
        />
      </View>
    </ImageBackground>
  );
};

export default AvailabilitySet;
