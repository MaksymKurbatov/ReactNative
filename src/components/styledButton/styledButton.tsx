import React from 'react';
import { Button, ButtonProps } from 'react-native-paper';
import { useTheme } from '@/hooks/use-theme';

type StyledButtonProps = Omit<ButtonProps, 'mode'> & {
  variant?: 'primary' | 'secondary';
};

const StyledButton: React.FC<StyledButtonProps> = ({ variant = 'primary', children, ...props }) => {
  const theme = useTheme();
  const color = variant === 'secondary' ? theme.secondaryButton : theme.primaryButton;

  return (
    <Button mode="contained" theme={{ colors: { primary: color } }} {...props}>
      {children}
    </Button>
  );
};

export default StyledButton;
