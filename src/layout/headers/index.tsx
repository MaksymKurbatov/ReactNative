import {Text, View, StyleSheet} from "react-native";
import StyledText from "@/components/practise_component/StyledText";
import {PropsWithChildren} from "react";

type HeaderProps = {
    totalTodos: number;
    completedTodos: number;
}
const Header: React.FC<HeaderProps> = ({totalTodos, completedTodos}) => {
    return (
        <View style={style.container}>
            <View style={style.mainContetn}>
                <View>
                    <StyledText> Total todo </StyledText>
                    <StyledText> March </StyledText>
                </View>
            </View>
            <StyledText> Complite: {completedTodos}/ {totalTodos} </StyledText>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        paddingTop: 80,
        paddingBottom: 15,
        paddingHorizontal: 20,
    },
    mainContetn: {
        flexDirection: 'row',
        marginBottom: 20,
        justifyContent: 'center',
        alignContent: 'center',
    }
})

export default Header;