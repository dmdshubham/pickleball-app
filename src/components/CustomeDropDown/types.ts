export interface CustomeDropDownProps {
  data: DropDownDataProps[];
  value: string;
  setValue: any;
  dropDownStyle?: any;
  placeholder?: string;
}

export interface DropDownDataProps {
  lable: string;
  value: number;
}
