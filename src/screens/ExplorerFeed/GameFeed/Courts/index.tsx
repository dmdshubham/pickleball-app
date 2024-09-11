import { View, TouchableOpacity, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Labels, Buttons } from '../../../../constants/labels';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { ADD_COURT_NAVIGATOR } from '@constants/screens';
import { FilterImg } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import Text from '../../../../components/Text';
import { FontSizes, Fonts, Spacing, Color } from '../../../../constants/common';
import ModalView from '@components/ModalView';
import { ItemProps, closeButtonProps } from './types';
import { CloseYellow } from '@assets/images';
import { styles } from './styles';
import { dummyData } from './data';

const GamesNearYou = ({ handleClose }: closeButtonProps) => {
  const [data, setData] = useState(dummyData);

  const SectionBlock = ({ slugIndex, title, content }: ItemProps) => (
    <View style={{ paddingVertical: 24 }}>
      <View style={{ paddingBottom: 12 }}>
        <Text content={title} />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {content.map((item: string, itemIndex: number) => (
          <TouchableOpacity
            onPress={() => {
              const newItems = [...data];
              newItems[slugIndex].content.forEach((item, index) => {
                newItems[slugIndex].content[index].isSelected = false;
              });
              newItems[slugIndex].content[itemIndex].isSelected =
                !data[slugIndex].content[itemIndex].isSelected;
              setData(newItems);
            }}
            style={[
              {
                backgroundColor: item.isSelected ? '#572BD6' : 'transparent',
                borderColor: item.isSelected ? '#572BD6' : Color.white,
              },
              styles.optionWrapper,
            ]}>
            <Text content={item.title} style={styles.optionText} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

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
            style={{ paddingHorizontal: Spacing.medium1 }}
            data={data}
            renderItem={({ item, index }) => (
              <SectionBlock
                slugIndex={index}
                title={item.title}
                content={item.content}
              />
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
