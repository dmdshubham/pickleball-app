export interface RenderLanguageListProps {
  item: itemProps;
  selectItem: (language: string) => void;
}
export interface itemProps {
  language: string;
  country: string;
  isSelect?: boolean;
  code: string;
}
