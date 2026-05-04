import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { Button, TextInput } from '@/components/ui/common-components';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { generateId } from '@/lib/utils';
import { TeamMember } from '@/types';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const { currentTeam, updateTeam, addTeamMember, removeTeamMember } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isEditing, setIsEditing] = useState(false);
  const [editedTeamName, setEditedTeamName] = useState(currentTeam?.name || '');
  const [newMemberName, setNewMemberName] = useState('');

  const handleSaveTeamName = () => {
    if (editedTeamName.trim() && currentTeam) {
      updateTeam({ name: editedTeamName });
      setIsEditing(false);
    }
  };

  const handleAddMember = () => {
    if (newMemberName.trim()) {
      const newMember: TeamMember = {
        id: generateId(),
        firstName: newMemberName,
      };
      addTeamMember(newMember);
      setNewMemberName('');
    }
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
    card: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    infoRow: {
      marginBottom: 12,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    infoLabel: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      marginBottom: 4,
    },
    infoValue: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
    },
    buttonGroup: {
      flexDirection: 'row',
      gap: 8,
      marginTop: 12,
    },
    membersList: {
      marginTop: 12,
    },
    memberItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: isDark ? '#2C2C2E' : '#F9F9F9',
      padding: 12,
      borderRadius: 8,
      marginBottom: 8,
      borderLeftWidth: 3,
      borderLeftColor: '#007AFF',
    },
    memberName: {
      fontSize: 14,
      fontWeight: '500',
      color: isDark ? '#FFF' : '#000',
    },
    removeBtn: {
      color: '#FF3B30',
      fontWeight: '600',
      fontSize: 13,
    },
    addMemberContainer: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 12,
    },
    addMemberInput: {
      flex: 1,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentTeam && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('profile.teamInformation')}</Text>
              <View style={styles.card}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>{t('profile.teamName')}</Text>
                  {isEditing ? (
                    <>
                      <TextInput
                        placeholder={t('profile.teamName')}
                        value={editedTeamName}
                        onChangeText={setEditedTeamName}
                      />
                      <View style={styles.buttonGroup}>
                        <Button
                          title={t('profile.save')}
                          onPress={handleSaveTeamName}
                          size="small"
                        />
                        <Button
                          title={t('profile.cancel')}
                          onPress={() => {
                            setIsEditing(false);
                            setEditedTeamName(currentTeam.name);
                          }}
                          variant="secondary"
                          size="small"
                        />
                      </View>
                    </>
                  ) : (
                    <>
                      <Text style={styles.infoValue}>{currentTeam.name}</Text>
                      <View style={styles.buttonGroup}>
                        <Button
                          title={t('profile.edit')}
                          onPress={() => setIsEditing(true)}
                          size="small"
                        />
                      </View>
                    </>
                  )}
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>{t('profile.gradeLevel')}</Text>
                  <Text style={styles.infoValue}>{currentTeam.gradeLevel}</Text>
                </View>

                <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.infoLabel}>{t('profile.teamDiscriminator')}</Text>
                  <Text
                    style={[
                      styles.infoValue,
                      {
                        fontFamily: 'monospace',
                        fontSize: 18,
                        letterSpacing: 1,
                        backgroundColor: isDark ? '#333' : '#F0F0F0',
                        padding: 8,
                        borderRadius: 6,
                        textAlign: 'center',
                        marginTop: 8,
                      },
                    ]}
                  >
                    {currentTeam.discriminator}
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: isDark ? '#999' : '#666',
                      marginTop: 8,
                    }}
                  >
                    {t('profile.shareCode')}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{`${t('profile.teamMembers')} (${currentTeam.members.length})`}</Text>

              <View style={styles.addMemberContainer}>
                <TextInput
                  placeholder={t('profile.memberNamePlaceholder')}
                  value={newMemberName}
                  onChangeText={setNewMemberName}
                  style={styles.addMemberInput}
                />
                <Button
                  title={t('profile.add')}
                  onPress={handleAddMember}
                  size="small"
                />
              </View>

              <View style={styles.membersList}>
                {currentTeam.members.map((member) => (
                  <View key={member.id} style={styles.memberItem}>
                    <Text style={styles.memberName}>{member.firstName}</Text>
                    <TouchableOpacity onPress={() => removeTeamMember(member.id)}>
                      <Text style={styles.removeBtn}>{t('profile.remove')}</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('profile.statistics')}</Text>
              <View style={styles.card}>
                <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.infoLabel}>{t('profile.totalScore')}</Text>
                  <Text style={styles.infoValue}>{currentTeam.totalScore}</Text>
                </View>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
