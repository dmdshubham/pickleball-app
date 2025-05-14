import ArrowDownIcon from '@assets/images/arrowDownIcon';
import ArrowUpIcon from '@assets/images/arrowUpIcon';
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import Animated, {
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import styles from './styles';
import Text from '@components/Text';
import { ANIMATION_TYPE } from '@constants/enum';
import ModalView from '@components/ModalView';
import { DropdownItemProps, DropdownProps } from './Types';
import globalStyles from '@styles/globalStyles';

const CustomDropdown: React.FC<DropdownProps> = ({
  items,
  selectedItem,
  onSelectItem = () => {},
  headerStyle,
  itemContainer,
  customCardTitleStyle,
  fromExploreFeed = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [selectedOption, setSelectedOption] = useState(
    selectedItem ? selectedItem : items[0],
  ); // Default to first item if selectedItem not comes
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });
  const height = useSharedValue(0);
  const buttonRef = useRef<TouchableOpacity | null>(null);

  const handleCloseModal = () => {
    setTimeout(() => {
      setExpanded(false);
    }, 0);
  };

  useEffect(() => {
    selectedItem
      ? setSelectedOption(selectedItem)
      : setSelectedOption(items[0]);
  }, [selectedItem]);

  const toggleExpand = () => {
    if (!expanded) {
      buttonRef.current?.measure((fx, fy, width, height, px, py) => {
        setDropdownPosition({ top: py + height, left: px, width });
      });
    }
    setExpanded(!expanded);
    height.value = withTiming(expanded ? 0 : items.length * 80, {
      duration: 300,
      easing: Easing.inOut(Easing.ease),
    });
  };

  const selectItem = (item: DropdownItemProps) => {
    if (onSelectItem) {
      onSelectItem(item);
    }
    setSelectedOption(item);
    handleCloseModal();
  };

  useEffect(() => {
    if (selectedItem?.label) {
      setSelectedOption(selectedItem);
    }
  }, [selectedItem]);

  return (
    <>
      <TouchableOpacity
        ref={buttonRef}
        style={{ ...styles.header, ...headerStyle }}
        onPress={toggleExpand}>
        <View style={styles.headerContent}>
          {fromExploreFeed ? selectedOption?.icon : null}
          <Text content={selectedOption.label} style={styles.headerText} />
          {expanded ? <ArrowUpIcon /> : <ArrowDownIcon />}
        </View>
        {selectedOption.subtitle ? (
          <Text
            content={selectedOption.subtitle}
            style={styles.headerSubtitle}
          />
        ) : null}
      </TouchableOpacity>
      {expanded && (
        <ModalView
          transparent
          animationType={ANIMATION_TYPE.FADE}
          visible={expanded}>
          <TouchableWithoutFeedback onPress={() => handleCloseModal()}>
            <View style={styles.overlay}>
              <Animated.View
                style={[
                  styles.dropdownContainer,
                  {
                    top: dropdownPosition.top,
                    left: dropdownPosition.left,
                    width: dropdownPosition.width,
                  },
                ]}>
                <FlatList
                  data={items}
                  keyExtractor={item => item.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => selectItem(item)}
                      style={{
                        ...globalStyles.cardBorder,
                        ...styles.card,
                        ...itemContainer,
                      }}>
                      {item?.icon}
                      <View style={styles.contentView}>
                        <Text
                          content={item.label}
                          style={{
                            ...styles.cardTitle,
                            ...customCardTitleStyle,
                          }}
                        />
                        {item?.subtitle && (
                          <Text
                            content={item.subtitle}
                            style={styles.cardSubtitle}
                          />
                        )}
                      </View>
                    </TouchableOpacity>
                  )}
                />
              </Animated.View>
            </View>
          </TouchableWithoutFeedback>
        </ModalView>
      )}
    </>
  );
};

export default CustomDropdown;
