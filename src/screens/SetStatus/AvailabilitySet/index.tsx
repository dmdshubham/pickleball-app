import React from 'react';
import { View, FlatList } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { createStyles } from './styles';
import { AVAILABILITY_IMAGE } from '@assets/images';
import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import Button from '@components/Button';
import { ButtonRole, Color, CountInt, Opacity } from '@constants/common';
import ImageBackground from '@components/ImageBackground';
import { RenderCourtList } from './RenderCourtList';
import { RenderDayTime } from './RenderDayTime';
import { HOME_FEED } from '@constants/screens';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@navigation/types';
import { useTheme } from '@styles/theme/ThemeProvider';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const AvailabilitySet = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const { selectedCourts, selectedTimes } = route.params;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  return (
    <ImageBackground startShadow={Opacity.opacity1} image={AVAILABILITY_IMAGE}>
      <View style={styles.modalUpperView}>
        <View
          style={[
            styles.modalView,
            theme?.dark ? null : { backgroundColor: Color.white },
          ]}>
          <Text
            content={'Labels.setStatus.Your_Availability_Header'}
            style={globalStyles.primaryText}
          />
          {selectedCourts?.length > 0 ? (
            <View>
              <Text
                content={'Labels.setStatus.Courts'}
                style={styles.courtTxt}
              />
              <FlatList
                data={selectedCourts}
                style={globalStyles.marginTop8}
                renderItem={({ item }) => <RenderCourtList court={item} />}
                keyExtractor={item => item.court_id}
              />
            </View>
          ) : null}
          <Text
            content={'Labels.setStatus.Days_Times'}
            style={styles.courtTxt}
          />
          {selectedTimes.length === CountInt.count0 ? (
            <Text
              content={'Labels.setStatus.Anytime'}
              style={styles.margin10}
            />
          ) : (
            <FlatList
              data={selectedTimes}
              style={globalStyles.marginTop8}
              renderItem={({ item }) => <RenderDayTime dayTime={item} />}
              keyExtractor={item => item.id.toString()}
            />
          )}
        </View>

        <Button
          onPress={() => navigation.navigate(HOME_FEED)}
          title={'Buttons.CONTINUE'}
          role={ButtonRole.primary}
        />
      </View>
    </ImageBackground>
  );
};

export default AvailabilitySet;
