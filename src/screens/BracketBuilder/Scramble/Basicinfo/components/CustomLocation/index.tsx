import React, { useState, useRef } from 'react';
import { Keyboard, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { GooglePlacesAutocomplete, GooglePlacesAutocompleteRef } from 'react-native-google-places-autocomplete';
import { createStyle } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { ShowGlobalToast } from '@utils/toastProvider';
import { ButtonRole, Color, CountInt, Durations, Opacity, ToastEnumType } from '@constants/common';
import Config from 'react-native-config';
import { LimeGreenCrossIcon, Search } from '@assets/images';
import { useTranslation } from 'react-i18next';
import { ClearButtonMode } from '@enums/ENUM';
import Button from '@components/Button';

type OnClickCustomLocation = (
    location: { lat: number | null; long: number | null },
    searchText: string
) => void;

interface CustomLocationProps {
    onClickCustomLocation: OnClickCustomLocation;
}

const CustomLocation: React.FC<CustomLocationProps> = ({
    onClickCustomLocation,
}) => {
    const { theme } = useTheme();
    const styles = createStyle(theme);
    const { t } = useTranslation();
    const googlePlacesRef = useRef<GooglePlacesAutocompleteRef>(null);
    const [showPlacesList, setShowPlacesList] = useState<boolean>(false);
    const [searchText, setSearchText] = useState<string>('');
    const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
    const [location, setLocation] = useState<{
        lat: number | null;
        long: number | null;
    }>({
        lat: 0,
        long: 0,
    });

    const handlePlaceSelect = (details: any) => {
        if (details?.geometry?.location) {
            setLocation({
                lat: details.geometry?.location.lat,
                long: details.geometry?.location.lng,
            });
            setIsLocationSelected(true);
            setSearchText(details.formatted_address || details.name || '');
        }
    };

    const handleClear = () => {
        setSearchText('');
        setIsLocationSelected(false);
        googlePlacesRef.current?.setAddressText('');
    };

    const onNextPress = () => {
        onClickCustomLocation(location, searchText)
    }

    const hasAllRequiredFields = () => {
        return (
            searchText
        );
    };

    return (
        <View style={styles.centeredView}>
            <TouchableWithoutFeedback
                onPress={() => {
                    Keyboard.dismiss();
                    setShowPlacesList(false);
                }}>
                <View style={styles.modalView}>
                    <TouchableWithoutFeedback onPress={() => { }}>
                        <View style={styles.suggestionsContainer}>
                            <GooglePlacesAutocomplete
                                ref={googlePlacesRef}
                                listViewDisplayed={showPlacesList}
                                placeholder={t('Placeholders.ENTER_THE_LOCATION')}
                                keepResultsAfterBlur={false}
                                onPress={(data, details = null) => {
                                    if (details) {
                                        handlePlaceSelect(details);
                                    }
                                }}
                                onFail={error => {
                                    ShowGlobalToast(
                                        error,
                                        ToastEnumType.error,
                                        Durations.Intermidiate,
                                        ToastEnumType.modal,
                                    );
                                }}
                                query={{
                                    key: `${Config.GOOOGLE_KEY}`,
                                    language: 'en',
                                }}
                                fetchDetails={true}
                                disableScroll={false}
                                textInputProps={{
                                    placeholderTextColor: Color.dimGray,
                                    value: searchText,
                                    onChangeText: text => {
                                        setSearchText(text.trimStart());
                                        if (text === '') {
                                            setIsLocationSelected(false);
                                        }
                                    },
                                    clearButtonMode: ClearButtonMode.never,
                                    style: {
                                        ...styles.textInput,
                                    },
                                    maxLength: CountInt.count100
                                }}
                                renderRightButton={() =>
                                    searchText ? (
                                        <TouchableOpacity
                                            activeOpacity={Opacity.opacity7}
                                            onPress={handleClear}>
                                            <LimeGreenCrossIcon color={theme.colors.primary} />
                                        </TouchableOpacity>
                                    ) : (
                                        <Search color={theme.colors.primary} />
                                    )
                                }
                                styles={{
                                    textInputContainer: styles.textInputContainer,
                                    textInput: styles.textInput,
                                    listView: styles.listView,
                                    description: styles.description,
                                    row: styles.row,
                                    poweredContainer: styles.poweredContainer,
                                }}
                            />
                        </View>
                    </TouchableWithoutFeedback>
                    <Button
                        style={{ marginTop: 80 }}
                        title={"Use this location"}
                        role={!hasAllRequiredFields() ? ButtonRole.default : ButtonRole.primary}
                        onPress={onNextPress}
                        disabled={!hasAllRequiredFields()}
                    />
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
};

export default CustomLocation;
