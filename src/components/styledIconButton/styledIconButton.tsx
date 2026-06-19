import React from 'react';
import {IconButton, IconButtonProps} from 'react-native-paper';
import {useTheme} from '@/hooks/use-theme';

type StyledIconButtonProps = Omit<IconButtonProps, 'iconColor'> & {
    variant?: 'primary' | 'secondary';
};

const StyledIconButton: React.FC<StyledIconButtonProps> = ({variant = 'primary', ...props}) => {
    const theme = useTheme();
    const color = variant === 'secondary' ? theme.secondaryButton : theme.primaryButton;

    return (
        <IconButton iconColor={color} size={20} {...props} onPress={() => {
            console.log(variant);
        }}/>
    );
};

export default StyledIconButton;
