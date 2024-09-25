import { ListItemProps } from '../Types';
import OutlinedButton from '@components/OutlinedButton';

const ListItem = ({ item }: ListItemProps) => (
  <OutlinedButton label={item.name} />
);

export default ListItem;
