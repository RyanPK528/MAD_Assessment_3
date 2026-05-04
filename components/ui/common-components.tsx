import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput as RNTextInput } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  disabled = false,
  loading = false,
  size = 'medium',
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      borderRadius: 8,
      paddingVertical: size === 'small' ? 8 : size === 'large' ? 16 : 12,
      paddingHorizontal: size === 'small' ? 16 : size === 'large' ? 24 : 20,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      backgroundColor:
        variant === 'primary'
          ? '#007AFF'
          : variant === 'danger'
            ? '#FF3B30'
            : isDark
              ? '#444'
              : '#E5E5EA',
      opacity: disabled ? 0.5 : 1,
    },
    text: {
      fontSize: size === 'small' ? 14 : size === 'large' ? 18 : 16,
      fontWeight: '600',
      color:
        variant === 'secondary'
          ? isDark
            ? '#FFF'
            : '#000'
          : '#FFF',
      marginRight: loading ? 8 : 0,
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading && <ActivityIndicator size="small" color="#FFF" />}
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
}

export const Card: React.FC<CardProps> = ({ children, onPress, style }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
  });

  if (onPress) {
    return (
      <TouchableOpacity style={[styles.container, style]} onPress={onPress} activeOpacity={0.7}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[styles.container, style]}>{children}</View>;
};

interface InputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  multiline?: boolean;
  editable?: boolean;
  style?: any;
}

export const TextInput: React.FC<InputProps> = ({
  placeholder,
  value,
  onChangeText,
  multiline = false,
  editable = true,
  style,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    input: {
      backgroundColor: colorScheme === 'dark' ? '#2C2C2E' : '#F9F9F9',
      borderWidth: 1,
      borderColor: colorScheme === 'dark' ? '#444' : '#E5E5EA',
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 16,
      color: colorScheme === 'dark' ? '#FFF' : '#000',
      minHeight: multiline ? 100 : 44,
    },
  });

  return (
    <RNTextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      placeholderTextColor={isDark ? '#999' : '#999'}
      value={value}
      onChangeText={onChangeText}
      multiline={multiline}
      editable={editable}
    />
  );
};

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'primary' }) => {

  const backgroundColor =
    variant === 'success'
      ? '#34C759'
      : variant === 'warning'
        ? '#FF9500'
        : variant === 'danger'
          ? '#FF3B30'
          : '#007AFF';

  const styles = StyleSheet.create({
    container: {
      backgroundColor,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      alignSelf: 'flex-start',
    },
    text: {
      color: '#FFF',
      fontSize: 12,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};

interface ProgressBarProps {
  progress: number; // 0-1
  height?: number;
  style?: any;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, height = 8, style }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      height,
      backgroundColor: isDark ? '#333' : '#E5E5EA',
      borderRadius: height / 2,
      overflow: 'hidden',
      width: '100%',
    },
    fill: {
      height: '100%',
      width: `${Math.min(progress * 100, 100)}%`,
      backgroundColor: '#34C759',
      borderRadius: height / 2,
    },
  });

  return (
    <View style={[styles.container, style]}>
      <View style={styles.fill} />
    </View>
  );
};

interface StatBoxProps {
  label: string;
  value: string | number;
  icon?: string;
}

export const StatBox: React.FC<StatBoxProps> = ({ label, value, icon }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      backgroundColor: isDark ? '#1C1C1E' : '#F9F9F9',
      borderRadius: 12,
      padding: 12,
      alignItems: 'center',
      minWidth: '30%',
    },
    icon: {
      fontSize: 24,
      marginBottom: 4,
    },
    value: {
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    label: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      textAlign: 'center',
    },
  });

  return (
    <View style={styles.container}>
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};
