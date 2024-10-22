import { Animated } from 'react-native';
import { getFontSize, getHeaderHeight, getTextOpacity } from '../utils';
import { styles } from '../styles';
import { Labels, Placeholders } from '@constants/labels';
import { Color, Fonts, FontSizes } from '@constants/common';
import SearchBar from '../SearchBar';
import Text from '@components/Text';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT, APP } from '@constants/screens';
import { useTranslation } from 'react-i18next';

interface AnimatedViewProps {
  searchText: string;
  handleSearch: (text: string) => void;
}

const AnimatedView = ({
  scrollY,
  searchText,
  handleSearch,
}: AnimatedViewProps) => {
  const { t } = useTranslation();
  return (
    <Animated.View
      style={[{ height: getHeaderHeight(scrollY) }, styles.animatedView]}>
      <Animated.Text
        style={[styles.animatedHeading, { fontSize: getFontSize(scrollY) }]}>
        {t('Labels.onboarding.Step_Seven_Heading')}
      </Animated.Text>
      <Animated.Text
        style={[
          styles.animatedSubHeading,
          { opacity: getTextOpacity(scrollY) },
        ]}>
        {t('Labels.onboarding.Step_Seven_Subeading')}
      </Animated.Text>
      <SearchBar
        searchText={searchText}
        handleSearch={handleSearch}
        placeHolder={'Placeholders.SEARCH_COURT'}
      />
      <Text
        content={t('Labels.onboarding.Cant_Find_Court')}
        links={[
          {
            text: t('Labels.onboarding.Add_Court'),
            onPress: () => {
              navigate(APP, {
                screen: ADD_COURT_NAVIGATOR,
                params: {
                  screen: ADD_NEW_COURT,
                },
              });
            },
            style: { color: Color.arcticLime },
          },
        ]}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontMedium1}
        style={styles.textBottomSpace}
      />
    </Animated.View>
  );
};

export default AnimatedView;
