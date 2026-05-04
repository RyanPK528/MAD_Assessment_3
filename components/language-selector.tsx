import React, { useState } from 'react';
import {
  View,
  Pressable,
  Text,
  Modal,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface LanguageSelectorProps {
  value: string;
  options: { value: string; label: string }[];
  onSelect: (value: string) => void;
}

export function LanguageSelector({ value, options, onSelect }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const selectedLabel = options.find(opt => opt.value === value)?.label || 'Select...';

  const styles = StyleSheet.create({
    container: {
      marginVertical: 8,
    },
    button: {
      borderWidth: 1,
      borderColor: isDark ? '#333' : '#E5E5EA',
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 14,
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      paddingBottom: 20,
      maxHeight: '70%',
    },
    modalHeader: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    modalTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
    },
    optionItem: {
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#F2F2F7',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    optionText: {
      fontSize: 14,
      color: isDark ? '#FFF' : '#000',
    },
    optionTextSelected: {
      fontWeight: '700',
      color: '#007AFF',
    },
    checkmark: {
      fontSize: 18,
      color: '#007AFF',
      fontWeight: '700',
    },
  });

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={() => setIsOpen(true)}>
        <Text style={styles.buttonText}>{selectedLabel}</Text>
      </Pressable>

      <Modal visible={isOpen} transparent={true} animationType="slide">
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setIsOpen(false)}
        >
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Language</Text>
            </View>
            <ScrollView>
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  style={styles.optionItem}
                  onPress={() => {
                    onSelect(option.value);
                    setIsOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.optionText,
                      value === option.value && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                  {value === option.value && <Text style={styles.checkmark}>✓</Text>}
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
