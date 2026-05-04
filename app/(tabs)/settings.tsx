import React from 'react';
import {
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useAppContext } from '@/context/app-context';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { Button } from '@/components/ui/common-components';
import { LanguageSelector } from '@/components/language-selector';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function SettingsScreen() {
  const { settings, updateSettings, resetTeamData } = useAppContext();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const languages = [
    { value: 'en', label: t('settings.languageEnglish') },
    { value: 'id', label: t('settings.languageBahasa') },
    { value: 'es', label: t('settings.languageSpanish') },
    { value: 'fr', label: t('settings.languageFrench') },
    { value: 'zh', label: t('settings.languageMandarin') },
  ];

  const handleResetTeamData = () => {
    resetTeamData();
    router.replace('/team-setup');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#000' : '#F9F9F9',
    },
    safeArea: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 16,
      paddingBottom: 20,
    },
    section: {
      marginTop: 24,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 12,
    },
    settingCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      marginBottom: 12,
      overflow: 'hidden',
    },
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    settingItemLast: {
      borderBottomWidth: 0,
    },
    languageOptionsContainer: {
      flexWrap: 'wrap',
      flexDirection: 'row',
      paddingVertical: 8,
      paddingHorizontal: 0,
    },
    settingLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    settingDescription: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
    },
    infoCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#FF9500',
    },
    infoTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 8,
    },
    infoText: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      lineHeight: 18,
    },
    dangerZone: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#FF3B30',
    },
    dangerTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: '#FF3B30',
      marginBottom: 12,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('settings.generalSettings')}</Text>
          
          <View style={styles.settingCard}>
            <View style={styles.settingItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingLabel}>{t('settings.gpsLabel')}</Text>
                <Text style={styles.settingDescription}>{t('settings.gpsDescription')}</Text>
              </View>
              <Switch
                value={settings.gpsEnabled}
                onValueChange={(value) =>
                  updateSettings({ gpsEnabled: value })
                }
                trackColor={{ false: '#767577', true: '#81C784' }}
                thumbColor={settings.gpsEnabled ? '#4CAF50' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingLabel}>{t('settings.soundAlertsLabel')}</Text>
                <Text style={styles.settingDescription}>{t('settings.soundAlertsDescription')}</Text>
              </View>
              <Switch
                value={settings.soundAlertsEnabled}
                onValueChange={(value) =>
                  updateSettings({ soundAlertsEnabled: value })
                }
                trackColor={{ false: '#767577', true: '#81C784' }}
                thumbColor={settings.soundAlertsEnabled ? '#4CAF50' : '#f4f3f4'}
              />
            </View>

            <View style={[styles.settingItem, styles.settingItemLast]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingLabel}>{t('settings.languageLabel')}</Text>
                <Text style={styles.settingDescription}>{t('settings.languageDescription')}</Text>
              </View>
            </View>

            <View style={[styles.settingItem, styles.settingItemLast]}>
              <LanguageSelector
                value={settings.language}
                options={languages}
                onSelect={(language) => updateSettings({ language })}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('settings.aboutTitle')}</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>{t('settings.whatIsTitle')}</Text>
            <Text style={styles.infoText}>{t('settings.whatIsDescription')}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('settings.dataManagementTitle')}</Text>
          
          <View style={styles.dangerZone}>
            <Text style={styles.dangerTitle}>⚠️ {t('settings.dangerZoneTitle')}</Text>
            <Text
              style={[styles.infoText, { marginBottom: 12 }]}
            >
              {t('settings.dangerZoneDescription')}
            </Text>
            <Button
              title={t('settings.resetTeamDataButton')}
              onPress={handleResetTeamData}
              variant="danger"
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>{t('settings.appInfoTitle')}</Text>
            <Text style={styles.infoText}>
              {t('settings.versionLabel')}: 1.0.0{'\n'}
              {t('settings.copyright')}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
