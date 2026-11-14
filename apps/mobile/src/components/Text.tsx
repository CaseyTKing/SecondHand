import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { colors, type, type TypeName } from '@/theme';

type TextColor = keyof typeof colors.text;

export interface TextProps extends RNTextProps {
  variant?: TypeName;
  color?: TextColor;
}

/** The only way screens render text — keeps type and colour on tokens. */
export function Text({ variant = 'body', color = 'primary', style, ...rest }: TextProps) {
  return <RNText style={[type[variant], { color: colors.text[color] }, style]} {...rest} />;
}
