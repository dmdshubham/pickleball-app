import { StyleSheet, View, TouchableOpacity, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Labels, Buttons } from '../../../../constants/labels';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { ADD_COURT_NAVIGATOR } from '@constants/screens';
import { FilterImg } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import Text from '../../../../components/Text';
import {
  FontSizes,
  Fonts,
  IconSize,
  Position,
  Spacing,
  Color,
} from '../../../../constants/common';
import ModalView from '@components/ModalView';
import { closeButtonProps } from './types';
import { CloseYellow, PickleballYellow } from '@assets/images';
import { styles } from './styles';

const DummyData = [
  {
    slug: 'court',
    title: 'Only show courts',
    content: [
      { title: 'Any', isSelected: false },
      { title: 'Indoor', isSelected: false },
      { title: 'Outdoor', isSelected: false },
    ],
  },
  {
    slug: 'nets',
    title: 'Nets',
    content: [
      { title: 'Any', isSelected: false },
      { title: 'Permanent nets', isSelected: false },
      { title: 'BYO/Tennis nets', isSelected: false },
    ],
  },
  {
    slug: 'type',
    title: 'Court Type',
    content: [
      { title: 'Any', isSelected: false },
      { title: 'Pickleball court', isSelected: false },
      { title: 'Converted tennis court', isSelected: false },
    ],
  },
  {
    title: 'Amenities',
    content: [{ title: 'None', isSelected: false }],
  },
];

type ItemProps = { title: string; content: any };

const SectionBlock = ({ title, content }: ItemProps) => (
  <View style={{ backgroundColor: 'red' }}>
    <Text content={title} />
    {content.map(item => (
      <Text content={item.title} style={{ color: 'blue' }} />
    ))}
  </View>
);

const GamesNearYou = ({ handleClose }: closeButtonProps) => {
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.topHeadingView}>
            <View style={styles.headingTitleView}>
              <Text
                content={Labels.exploreCourtScreen.Filters}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
              />
              <View style={styles.clearFiltersWrapper}>
                <TouchableOpacity onPress={() => {}}>
                  <Text
                    content={Labels.exploreCourtScreen.ClearFilters}
                    fontFamily={Fonts.sfProSemibold}
                    fontSize={FontSizes.fontSmall4}
                    style={styles.countStyle}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                onPress={handleClose}
                style={styles.closeImgStyle}>
                <CloseYellow />
              </TouchableOpacity>
            </View>
          </View>
          <FlatList
            data={DummyData}
            renderItem={({ item }) => (
              <SectionBlock title={item.title} content={item.content} />
            )}
            keyExtractor={item => item.slug}
          />
        </View>
      </View>
    </ModalView>
  );
};

const Courts = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const handleClose = () => setIsVisibleGamesNear(false);
  const navigation = useNavigation<NavigationProp>();
  return (
    <View style={styles.container}>
      <View style={styles.hrFlex}>
        <Text
          content={Labels.exploreScreen.CourtsNearBy}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={[
            styles.gamesNearByTitleStyle,
            globalStyles.header2,
            { flexGrow: 1 },
          ]}
        />
        <TouchableOpacity onPress={() => setIsVisibleGamesNear(true)}>
          <FilterImg />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate(ADD_COURT_NAVIGATOR)}>
        <Text content={Buttons.ADD_COURT} />
      </TouchableOpacity>
      {isVisibleGamesNear ? <GamesNearYou handleClose={handleClose} /> : null}
    </View>
  );
};

export default Courts;
