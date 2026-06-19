import {Text, TextProps, StyleSheet} from 'react-native';
import {Colors} from '@/constants/theme';

type StyledTextProp = TextProps;

const StyledText: React.FC<StyledTextProp> = ({style, ...props}) => {
    return <Text style={[styles.base, style]}{...props}/>
}

const styles = StyleSheet.create({
    base: {
        color: Colors.dark.backgroundSelected,
    }

})

export default StyledText;