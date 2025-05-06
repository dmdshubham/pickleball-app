import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { DefaultUserImg } from '@assets/images';
import { MyGroupFriendProps } from '@components/MyGroupCard/Types';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Color, CountInt } from '@constants/common';
import { styles } from './styles';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';

const MyGroupFriend: React.FC<
  MyGroupFriendProps & { isGroup: boolean }
> = item => {
  const openUserDetails = () => {
    navigate(USER_PROFILE_OTHER, {
      userId: item?.uuid,
    });
  };

  const { groupObj, addMemberIntoGroupApi, removeMemberIntoGroupApi } =
    useCreateNewGroup();

  function renderButton() {
    if (
      groupObj?.members?.map(member => member?.uuid)?.includes(item?.uuid) &&
      !item?.isGroup
    ) {
      return (
        <View
          style={[
            styles.followButtonNew,
            { backgroundColor: Color.chineseBlack },
          ]}>
          <Text content={'Labels.scramble.added'} style={styles.buttonText} />
        </View>
      );
    }

    if (item?.isGroup) {
      return (
        <TouchableOpacity
          style={[
            styles.followButtonNew,
            { backgroundColor: Color.chineseBlack },
          ]}
          onPress={() => removeMemberIntoGroupApi(item)}>
          <Text
            content={'Labels.gameScreen.remove'}
            style={styles.buttonText}
          />
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        style={styles.followButtonNew}
        onPress={() => addMemberIntoGroupApi(item)}>
        <Text content={'Labels.scramble.add'} style={styles.followButtonText} />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={openUserDetails} style={styles.userItem}>
      {item.profile_image ? (
        <Image
          source={{ uri: item.profile_image }}
          style={[styles.imageWrapper, styles.avatar]}
        />
      ) : (
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </View>
      )}
      <View style={styles.innerView}>
        <View style={styles.borderLine}>
          <Text
            style={styles.name}
            content={`${item.first_name} ${item.last_name}`}
          />
          {item?.state || item?.country_abbreviation ? (
            <Text
              content={
                item?.state && item?.country_abbreviation
                  ? `${item?.state}, ${item?.country_abbreviation}`
                  : item?.state
                    ? item?.state
                    : ''
              }
              style={styles.details}
              numberOfLines={CountInt.count1}
            />
          ) : null}
          <Text
            content={`D: ${item?.rating_doubles ?? CountInt.count0}  S: ${item?.rating_singles ?? CountInt.count0}  SS: ${item?.rating_skinny_singles ?? CountInt.count0}`}
            style={styles.ratings}
          />
        </View>
        {renderButton()}
      </View>
    </TouchableOpacity>
  );
};

export default MyGroupFriend;
