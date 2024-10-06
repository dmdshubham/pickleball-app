import Text from '@components/Text';
import { Alignment, Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View, FlatList } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { PlusBlack, BlackToggle } from '@assets/images';
import { ListItemProps, SelectCourtsTimeProps } from './Types/types.ts';
import { convertTo12HourFormat } from '@utils/commonUtils.ts';
import { CourtAndTimeListType } from '@enums/ENUM.ts';

const SelectCourtsTimeView = ({
  listData,
  plusButtonClick,
  toggleButtonClick,
  viewButtonClick,
  radioButtonClick,
  heading,
  isToggle,
  type,
}: SelectCourtsTimeProps) => {
  // ------ Heading View ------ //
  const selectCourtsView = () => {
    return (
      <View>
        <View style={styles.selectCourtsView}>
          <Text
            content={heading}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
          />
          <TouchableOpacity
            style={styles.plusIconView}
            onPress={plusButtonClick}>
            <PlusBlack />
          </TouchableOpacity>
        </View>
        <View style={styles.horizontalLine} />
        {heading === Labels.setStatus.Select_Courts ? (
          <View style={styles.selectCourtsView}>
            <Text
              content={Labels.setStatus.Open_To_Explore}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall4}
            />
            {toggleButtonView()}
          </View>
        ) : null}
      </View>
    );
  };

  // ------ Toggle Button View ------ //
  const toggleButtonView = () => {
    return (
      <TouchableOpacity
        onPress={toggleButtonClick}
        style={[
          styles.toggleView,
          { backgroundColor: isToggle ? Color.arcticLime : Color.lightGrey },
        ]}>
        <View
          style={{
            alignItems: isToggle ? Alignment.flex_end : Alignment.flex_start,
          }}>
          <BlackToggle />
        </View>
      </TouchableOpacity>
    );
  };

  // ------ List View ------ //
  const courtsTimeListView = () => {
    return (
      <View>
        <View style={styles.courtListFirstItem}>
          <View style={styles.listFirstItemView}>
            <Text
              content={type === CourtAndTimeListType.COURTS ? Labels.setStatus.All_Fav_Courts : Labels.setStatus.All_Available_Times}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
            />
            <TouchableOpacity onPress={viewButtonClick}>
              <Text
                content={Labels.homeFeed.View}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                style={styles.viewText}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.checkButton} />
        </View>
        <FlatList
          data={listData}
          extraData={listData}
          renderItem={({ item, index }: ListItemProps) =>
            renderCourtTimeListItem(item, index, type)
          }
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          scrollEnabled={false}
        />
      </View>
    );
  };

  // ------ List Item View ------ //
  const renderCourtTimeListItem = (item, index, type) => {
    return (
      <View>
        <View style={styles.courtListViewItem}>
          <Text
            content={type === CourtAndTimeListType.COURTS ? 'Palm Beach Court' : convertTo12HourFormat(
              `${item.time_from} - ${item.time_to}`,
            )} // TODO: for the fav courts getting IDs only so need to check with BE team for names
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
          />
          <TouchableOpacity
            onPress={radioButtonClick}
            style={styles.checkButton}
          />
        </View>
      </View>
    );
  };

  return (
    <View>
      {selectCourtsView()}
      {courtsTimeListView()}
    </View>
  );
};

export default SelectCourtsTimeView;
