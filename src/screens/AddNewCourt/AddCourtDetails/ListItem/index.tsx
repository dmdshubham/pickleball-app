import { ListItemProps } from '../Types';
import OutlinedButton from '@components/OutlinedButton';

const ListItem = ({ item, title, onSelectionChange }: ListItemProps) => (
  <OutlinedButton 
    item={item} 
    title={title} 
    onSelectionChange={onSelectionChange}/>
);

export default ListItem;
