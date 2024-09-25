import React, { useEffect, useState } from 'react';
import { View, SafeAreaView } from 'react-native';
import { ButtonRole, Color, FontSizes, Fonts, MapRadius } from '@constants/common';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate } from '@utils/navUtils';
import { styles } from './styles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import CourtsList from '@components/CourtsList';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { useDispatch } from 'react-redux';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { setCourts } from '@redux/reducers/courtsSlice';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT, APP, NEW_GAME_SUCCESS } from '@constants/screens';

const NewGameCourt = () => {

    const [filteredData, setFilteredData] = useState([]);
    const [favCourtIds, setFavCourtIds] = useState([]);
    const [searchText, setSearchText] = useState("");

    const dispatch = useDispatch();

    useEffect(() => {
        getFavCourt();
    }, []);

    const { favCourtData, getFavCourt } = useFavCourtLocation();
    const { courtsData, loading, error } = useFetchCourts(MapRadius);

    const handleToggleFavourite = (id: string) => {
        if (favCourtIds.includes(id)) {
            setFavCourtIds(favCourtIds.filter(item => item !== id));
        } else {
            setFavCourtIds([...favCourtIds, id]);
        }
    };

    useEffect(() => {
        if (courtsData && courtsData.length > 0) {
            setFilteredData(courtsData);
            dispatch(setCourts(courtsData));
        }
    }, [courtsData, dispatch]);

    useEffect(() => {
        const courtsFilteredData = courtsData.filter(
            court => court?.court_name?.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredData(courtsFilteredData);
    }, [searchText, courtsData]);

    const handleSearch = (value: string) => {
        setSearchText(value)
    }

    const checkNextButton = () => {
        if (favCourtIds.length > 0) {
            return ButtonRole.primary;
        } else {
            return ButtonRole.default;
        }
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={globalStyles.flex1}>

                <Text
                    content={Labels.gameScreen.selectCourt}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontLarge4}
                    style={globalStyles.primaryText}
                />

                <Text
                    style={[globalStyles.subHeading, styles.marginBxLarge2]}
                    content={Labels.gameScreen.selectCourtSubHeading}
                />

                <SearchBar
                    searchText={searchText}
                    handleSearch={handleSearch}
                    placeHolder={Placeholders.SEARCH_COURT}
                />
                <Text
                    content={Labels.onboarding.Cant_Find_Court}
                    links={[
                        {
                            text: Labels.onboarding.Add_Court,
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
                />

                <View style={styles.subContainer}>
                    {filteredData.length === 0 && <NoCourtData />}
                    <View style={styles.listView}>
                        <CourtsList
                            filteredData={filteredData}
                            handleToggleFavourite={handleToggleFavourite}
                            favCourtIds={favCourtIds}
                            onPressCall={true}
                        />
                    </View>
                </View>

                <View style={styles.footerBg}>
                    <OnboardingFooter
                        backTitle={Buttons.CANCEL}
                        role={checkNextButton()}
                        onBackPress={() => goBack()}
                        // onNextPress={() => navigate("FinalSuccess")}
                        onNextPress={() => navigate(NEW_GAME_SUCCESS)}
                    />
                </View>
            </SafeAreaView>
        </View>
    );
};

export default NewGameCourt;