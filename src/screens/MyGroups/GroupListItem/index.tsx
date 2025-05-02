import React from 'react';
import { MyGroupsStyles } from '../styles';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';
import MyGroupCard from '@components/MyGroupCard';

const GroupListItem = ({
  item,
  index,
}: {
  item: MyGroupItemProps;
  index: number;
}) => {
  const searchTourneyItem = () => {};
  return (
    <MyGroupCard
      key={index}
      customStyle={MyGroupsStyles.listItemStyle}
      logoStyle={MyGroupsStyles.itemBannerStyle}
      imageViewStyle={MyGroupsStyles.imageViewStyle}
      onPress={searchTourneyItem}
      {...item}
    />
  );
};

export default GroupListItem;
