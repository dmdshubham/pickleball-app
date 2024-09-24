import React, { useState } from 'react';
import { FlatList, TouchableOpacity, View, SafeAreaView, ScrollView, TextInput } from 'react-native';
import { styles } from './styles';
import { ButtonRole, Color, FontSizes, Fonts, InputMode } from '@constants/common';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import OnboardingFooter from '@components/Footer/Onboarding';
import SkillRatingsList from '@screens/ProfileRating/RatingsInfo/SkillRatingsList';
import ToggleSwitch from '@components/ToggleSwitch';
import DateMonthComponent from '../components/DateMonthComponent';
import SelectTimeComponent from '../components/SelectTimeComponent';
import SectionBlock from '../components/SectionBlock';
import { CreateGameData, CreateGameTypeData } from '../../../data/createGameData';
import { goBack } from '@utils/navUtils';

const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;
const MILLISECONDS_PER_DAY = 24 * MILLISECONDS_PER_HOUR;

const CreateNewGame = () => {
    const [selectedDay, setSelectedDay] = useState('');
    const [selectedMonth, setSelectedMonth] = useState('');
    const [selectedTimezone, setSelectedTimezone] = useState('');
    const [startTimeValue, setStartTimeValue] = useState(Date.now() % MILLISECONDS_PER_DAY);
    const [data, setData] = useState(CreateGameTypeData);
    const [createGameData, setCreateGameData] = useState(CreateGameData);
    const [selectedUnlimited, setSelectedUnlimited] = useState(false);
    const [numberOfPlayers, setNumberOfPlayers] = useState("");

    const onChangeToggle = (isEnabled: boolean) => {

    }

    const checkNextButton = () => {
        return ButtonRole.primary;
    };

    const renderGameData = ({ item, index, type }: any) => (
        <SectionBlock
            slugIndex={index}
            title={item.title}
            content={item.content}
            dataSource={type == "gameType" ? data : createGameData}
            setDataSource={type == "gameType" ? setData : setCreateGameData}
        />
    );

    return (
        <View style={styles.container}>
            <SafeAreaView style={globalStyles.flex1}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Text
                        content={Buttons.NEW_GAME}
                        fontFamily={Fonts.workSansMedium}
                        fontSize={FontSizes.fontLarge4}
                        style={styles.setLoc}
                    />

                    <FlatList
                        style={styles.sectionBlockGameType}
                        scrollEnabled={false}
                        data={data}
                        renderItem={({ item, index }) => renderGameData({ item, index, type: 'gameType' })}
                        keyExtractor={item => item.slug}
                    />

                    <DateMonthComponent
                        setSelectedDay={setSelectedDay}
                        selectedDay={selectedDay}
                        setSelectedMonth={setSelectedMonth}
                        selectedMonth={selectedMonth}
                    />

                    <SelectTimeComponent
                        startTimeValue={startTimeValue}
                        setStartTimeValue={setStartTimeValue}
                        selectedTimezone={selectedTimezone}
                        setSelectedTimezone={setSelectedTimezone}
                    />

                    <FlatList
                        style={[styles.sectionBlockWrapper]}
                        scrollEnabled={false}
                        data={createGameData}
                        renderItem={({ item, index }) => renderGameData({ item, index, type: 'createGame' })}
                        keyExtractor={item => item.slug}
                    />

                    <Text
                        content={Labels.gameScreen.maxPlayers}
                        style={styles.sectionBlockTitleText}
                    />
                    <Text
                        content={Labels.gameScreen.maxPlayersDesc}
                        style={styles.smallText}
                    />

                    <View style={styles.row}>
                        <TouchableOpacity
                            onPress={() => setSelectedUnlimited(!selectedUnlimited)}
                            style={[
                                {
                                    backgroundColor: selectedUnlimited ? Color.iris : Color.transparent,
                                    borderColor: selectedUnlimited ? Color.iris : Color.white,
                                },
                                styles.optionWrapper,
                            ]}
                        >
                            <Text content={Buttons.UNLIMITED} style={styles.optionText} />
                        </TouchableOpacity>

                        <TextInput
                            style={styles.maxPlayerInput}
                            placeholder={Placeholders.PLACEHOLDER_ZERO}
                            placeholderTextColor={Color.dimGray}
                            keyboardType={InputMode.numeric}
                            value={numberOfPlayers}
                            editable={!selectedUnlimited}
                            onChangeText={(val) => setNumberOfPlayers(val)}
                        />
                    </View>

                    <Text
                        content={Labels.gameScreen.filterSkillLevel}
                        style={styles.sectionBlockTitleText}
                    />
                    <Text
                        content={Labels.gameScreen.filterSkillDesc}
                        style={[styles.smallText]}
                    />

                    <View style={styles.levelContainer}>
                        <View style={styles.toggleContainer}>
                            <Text content={Labels.gameScreen.customLevelFilter} />
                            <ToggleSwitch onChangeToggle={onChangeToggle} />
                        </View>
                    </View>

                    <SkillRatingsList />
                    <View style={styles.toggleContainer}>
                        <Text style={globalStyles.normalText} content={Labels.gameScreen.requireDuprAccount} />
                        <ToggleSwitch onChangeToggle={onChangeToggle} />
                    </View>
                    <View style={styles.toggleContainer}>
                        <Text style={styles.toggleContant} content={Labels.gameScreen.allPlayersDuprGame} />
                        <ToggleSwitch onChangeToggle={onChangeToggle} />
                    </View>
                </ScrollView>
                <View style={styles.footerBg}>
                    <OnboardingFooter
                        backTitle={Buttons.CANCLE}
                        role={checkNextButton()}
                        onBackPress={() => goBack}
                        onNextPress={() => { }}
                    />
                </View>
            </SafeAreaView>
        </View>
    );
};

export default CreateNewGame;