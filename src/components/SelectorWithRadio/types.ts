interface OptionProps {
    label: string
}

export interface SelectorWithRadioProps {
    item: OptionProps;
    radioButtonClick: (item: OptionProps) => void;
    isSelected: boolean;
}