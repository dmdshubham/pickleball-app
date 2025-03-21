import Text from '../Text';
import { View, FlatList, TouchableOpacity } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { ADD_NEW_COURT, SET_STATUS } from '@constants/screens';
import DisablePickleball from '@assets/images/disablePickleball';
import EnablePickleball from '@assets/images/enablePickleball';
import { Color, Spacing } from '@constants/common';
import { TabHeaderPorps } from './types';
import ColorPalette from '@styles/theme/Palette';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';

const TabHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
  screenName,
  isDualButtonLayout,
  fromSetStatus,
  style,
}: TabHeaderPorps) => {
  const renderTabItems = (item: string) => {
    const tabItemPress = (item: string) => {
      if (tabSelectedItem) {
        tabSelectedItem(item);
      }
    };

    const getSelectedItemColor = item => {
      if (item === 'Labels.setStatus.Resting') {
        return [{ backgroundColor: ColorPalette.error400 }];
      } else if (item === 'Labels.setStatus.LookingToPlay') {
        return [{ backgroundColor: Color.americanOrange }];
      } else if (item === 'Labels.setStatus.OnTheCourts') {
        return { backgroundColor: Color.arcticLime };
      }
    };
    const getStyle = item => {
      if (item === 'Labels.setStatus.Resting') {
        return [styles.selectedBlackBg, { borderColor: ColorPalette.error400 }];
      } else if (item === 'Labels.setStatus.LookingToPlay') {
        return [styles.selectedBlackBg, { borderColor: Color.americanOrange }];
      } else if (item === 'Labels.setStatus.OnTheCourts') {
        return [styles.selectedBlackBg, { borderColor: Color.arcticLime }];
      }
    };
    const getIcon = item => {
      if (item === 'Labels.setStatus.Resting') {
        return <Resting />;
      } else if (item === 'Labels.setStatus.LookingToPlay') {
        return <LookingToPlay />;
      } else if (item === 'Labels.setStatus.OnTheCourts') {
        return <OnTheCourt />;
      }
    };
    return (
      <TouchableOpacity
        onPress={() => tabItemPress(item)}
        style={[
          styles.topTabItemStyle,
          screenName === SET_STATUS || screenName === ADD_NEW_COURT
            ? selectedTitle === item
              ? [styles.selectedPurpleBg, getSelectedItemColor(item)]
              : getStyle(item)
            : null,
          isDualButtonLayout ? styles.tabView : null,
          fromSetStatus ? styles.justifyCenter : null,
        ]}>
        {item === 'Labels.homeFeed.Nearby' ? (
          <View style={styles.paddleContainer}>
            {
              selectedTitle === 'Labels.homeFeed.Nearby' ? (
                <EnablePickleball width={Spacing.xxxxLarge3} />
              ) : (
                <DisablePickleball width={Spacing.xxxxLarge3} />
              )
            }
          </View>
        ) : (
          <View style={styles.alignment}>
            <View style={styles.marginRight5}>{getIcon(item)}</View>
            <Text
              style={[
                selectedTitle === item
                  ? [globalStyles.topTabText, style]
                  : [globalStyles.topDisableTabText, style],
                screenName === SET_STATUS || screenName === ADD_NEW_COURT
                  ? selectedTitle === item
                    ? styles.topTabText
                    : styles.topDisableTabText
                  : null,
                isDualButtonLayout ? styles.textStyle : null,
                screenName === ADD_NEW_COURT ? styles.newCourtButtonText : null,
                selectedTitle === item &&
                (selectedTitle === 'Labels.setStatus.LookingToPlay' ||
                  selectedTitle === 'Labels.setStatus.OnTheCourts')
                  ? { color: Color.black }
                  : null,
              ]}
              content={item}
            />
          </View>
        )}
        {screenName !== SET_STATUS && screenName !== ADD_NEW_COURT ? (
          <View
            style={[
              { height: selectedTitle === item ? 3 : 0 },
              styles.titleViewStyle,
            ]}
          />
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={tabHeaders}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      horizontal={!isDualButtonLayout}
      numColumns={isDualButtonLayout ? 2 : 0}
      renderItem={({ item, index }) => renderTabItems(item, index)}
    />
  );
};
export default TabHeader;
