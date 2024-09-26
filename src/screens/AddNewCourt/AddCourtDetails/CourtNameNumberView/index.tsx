import { View, TextInput, FlatList } from 'react-native';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { Color } from '@constants/common';
import { useState, useRef } from 'react';
import { CourtNameNumberViewProps } from './Types/Types';

const CourtNameNumberView = ({ min = 0, max = 49, onValueChange } : CourtNameNumberViewProps) => {

  const [selectedIndex, setSelectedIndex] = useState(0);
  const flatListRef = useRef(null);
  const courtNumberList = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const ITEM_HEIGHT = 50;

  const handleScroll = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);
    if (index !== selectedIndex) {
      setSelectedIndex(index);
      onValueChange(courtNumberList[index]);
    }
  };

  const renderNumberListItem = (item, index) => {
    return (
      <View style={[styles.item]}>
        <Text
          content={item}
          style={[styles.itemText, selectedIndex + 1 === index && styles.selectedItemText]}
        />
      </View>
    );
  };

  const renderNumberView = () => {
    return (
      <View style={styles.numberContainer}>
        <FlatList
          ref={flatListRef}
          data={courtNumberList}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item, index }) => renderNumberListItem(item, index)}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          onScroll={handleScroll}
          getItemLayout={(data, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text
        content={Labels.addCourt.Court_Name}
        style={styles.courtName}
      />
      <TextInput
        style={styles.courtNameInput}
        placeholder={Labels.addCourt.Court_Ex}
        placeholderTextColor={Color.dimGray}
      />
      <Text
        content={Labels.addCourt.Number}
        style={styles.courtName}
      />
      <View style={styles.numberView}>
        {renderNumberView()}
      </View>
    </View>
  );
};

export default CourtNameNumberView;
