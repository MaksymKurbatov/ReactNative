import React from "react";
import {View, StyleSheet} from "react-native";
import StyledText from "@/components/practise_component/StyledText";
import StyledButton from "@/components/styledButton/styledButton";
import StyledIconButton from "@/components/styledIconButton/styledIconButton";
import StyledCheckBox from "@/components/styledChekBox/styledCheckBox";

type TodoProps = {
    title: string;
    isCompleted: boolean;
    onToggle: () => void;
}
const TodoItem: React.FC<TodoProps> = ({
                                           title,
                                           isCompleted,
                                           onToggle = () => {
                                           },
                                       }) => {
    return (
        <View style={[styles.container]}>
            <StyledCheckBox
                checked={isCompleted}
                onToggle={onToggle}
            />
            <StyledText style={[isCompleted && styles.completed]}>{title}</StyledText>
            <View style={styles.buttons}>
                <StyledIconButton mode='contained-tonal' icon="pencil"></StyledIconButton>
                <StyledIconButton variant='secondary' mode='contained-tonal' icon="delete"></StyledIconButton>
            </View>
        </View>
    )
}

export default TodoItem;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        // alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
        marginVertical: 5,
        backgroundColor: '#fff',
    },
    completed: {
        textDecorationLine: 'line-through',
    },
    buttons: {
        flexDirection: 'row',
        gap: 2,
    }
})