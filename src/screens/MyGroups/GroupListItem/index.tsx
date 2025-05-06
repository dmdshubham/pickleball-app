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
  return (
    <MyGroupCard
      key={index}
      customStyle={MyGroupsStyles.listItemStyle}
      logoStyle={MyGroupsStyles.itemBannerStyle}
      imageViewStyle={MyGroupsStyles.imageViewStyle}
      {...item}
    />
  );
};

export default GroupListItem;
