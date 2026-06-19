import React from "react";
import {ButtonProps, Checkbox} from 'react-native-paper';
import {CheckboxProps} from "@expo/ui";

type StyledCheckboxProps = {
    checked: boolean;
    onToggle: () => void;
};
const StyledCheckBox: React.FC<StyledCheckboxProps> = ({
                                                           checked,
                                                           onToggle,
                                                       }) => {
    return (
        <Checkbox
            status={checked ? "checked" : "unchecked"}
            onPress={onToggle}
        />
    );
};

export default StyledCheckBox;