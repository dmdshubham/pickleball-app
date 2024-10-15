import React, { useState } from 'react';
import { TouchableOpacity, View, ScrollView, Image } from 'react-native';
import { ButtonRole, FontSizes, Fonts, ResizeMode, Spacing } from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import SectionBlock from '../components/SectionBlock';
import { CreateGroupTypeData, GroupFormats } from '../../../data/createGameData';
import { NewGroup } from '@enums/ENUM';
import { styles } from './styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import Input from '@components/TextInput';
import SkillRatingsFilter from '@components/Filters/SkillRatingsFilter';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import globalStyles from '@styles/globalStyles';

const CreateNewGroup = ({ }) => {
    const [groupFormatdata, setGroupFormatData] = useState(GroupFormats);
    const [data, setData] = useState(CreateGroupTypeData);
    const [groupDescription, setGroupDescription] = useState("");
    const [groupName, setGroupName] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [profilePic, setProfilePic] = useState('');

    const checkNextButton = () => {
        if (groupName && groupDescription && profilePic) {
            return ButtonRole.primary;
        } else {
            return ButtonRole.default
        }
    };

    const renderGameData = ({ item, index }: any) => (
        <SectionBlock
            key={index}
            slugIndex={index}
            title={item.title}
            content={item.content}
            dataSource={data}
            setDataSource={setData}
        />
    );

    const renderGroupData = ({ item, index }: any) => (
        <SectionBlock
            key={index}
            slugIndex={index}
            title={item.title}
            content={item.content}
            dataSource={groupFormatdata}
            setDataSource={setGroupFormatData}
        />
    );

    const handleEdit = () => {
        setModalVisible(true)
    }

    const handleClose = () => setModalVisible(false);

    const onClickNext = () => {

    }

    return (
        <View style={styles.container}>
            <CommonSafeAreaView>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Text
                        content={Labels.newGroup.CreateNewGroup}
                        fontFamily={Fonts.workSansMedium}
                        fontSize={FontSizes.fontLarge4}
                        style={styles.setLoc}
                    />
                    <Text
                        content={Labels.newGroup.CreateGroupSubText}
                        fontFamily={Fonts.workSansMedium}
                        fontSize={FontSizes.fontMedium1}
                        style={styles.setLoc}
                    />

                    <View style={{ marginVertical: Spacing.large4 }}>
                        {profilePic ? (
                            <Image
                                style={[styles.imageStyle]}
                                resizeMode={ResizeMode.cover}
                                source={{ uri: profilePic }}
                            />
                        ) : (
                            <ProfilePic
                                height={Spacing.spacing156}
                                width={Spacing.spacing156}
                            />
                        )}
                        <TouchableOpacity
                            onPress={handleEdit}
                            style={[styles.profileEdit]}>
                            <ProfileEdit
                                size={Spacing.large2}
                            />
                        </TouchableOpacity>
                    </View>

                    {data.map((item, index) =>
                        renderGameData({ item, index, type: NewGroup.GROUP_TYPE })
                    )}

                    <View style={styles.inputContainerStyle}>
                        <Input
                            value={groupName}
                            onChangeText={value => setGroupName(value)}
                            placeholder={Labels.newGroup.GroupNamePlaceholder}
                            label={Labels.newGroup.GroupName}
                            containerStyle={styles.innerInputStyle}
                        />
                    </View>
                    <Input
                        value={groupDescription}
                        onChangeText={value => setGroupDescription(value)}
                        label={Labels.newGroup.GroupDescription}
                        placeholder={Labels.newGroup.GroupDescriptionPlaceholder}
                        containerStyle={styles.innerInputStyle}
                    />

                    <SkillRatingsFilter />

                    <Text
                        content={Labels.newGroup.GroupFormats}
                        fontFamily={Fonts.workSansMedium}
                        fontSize={FontSizes.fontMedium1}
                        style={styles.formatText}
                    />
                    {groupFormatdata.map((item, index) =>
                        renderGroupData({ item, index, type: NewGroup.GROUP_FORMAT })
                    )}

                </ScrollView>
                <View style={styles.footerBg}>
                    <OnboardingFooter
                        coverFullWidth={true}
                        backTitle={Buttons.CANCEL}
                        nextTitle={Buttons.NEXT}
                        role={checkNextButton()}
                        onBackPress={() => goBack()}
                        onNextPress={() => onClickNext()}
                    />
                </View>
            </CommonSafeAreaView>

            <ImagePickerModal
                modalVisible={modalVisible}
                handleClose={handleClose}
                setProfilePic={setProfilePic}
                profilePic={profilePic}
                setModalVisible={setModalVisible}
            />
        </View>
    );
};

export default CreateNewGroup;