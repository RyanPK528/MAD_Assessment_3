import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { router } from 'expo-router';
import { Button, TextInput, Badge } from '@/components/ui/common-components';
import { generateTeamDiscriminator, generateId } from '@/lib/utils';
import { Team, TeamMember } from '@/types';

export default function TeamSetupScreen() {
  const { t } = useTranslation();
  const { setCurrentTeam, setIsAppInitialized } = useAppContext();
  const [teamName, setTeamName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('');
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [currentMemberName, setCurrentMemberName] = useState('');
  const [step, setStep] = useState<'basic' | 'members' | 'confirm'>(
    'basic'
  );

  const handleAddMember = () => {
    if (currentMemberName.trim()) {
      const newMember: TeamMember = {
        id: generateId(),
        firstName: currentMemberName,
      };
      setMembers([...members, newMember]);
      setCurrentMemberName('');
    }
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers(members.filter((m) => m.id !== memberId));
  };

  const handleCreateTeam = () => {
    if (teamName.trim() && members.length > 0) {
      const newTeam: Team = {
        id: generateId(),
        name: teamName,
        gradeLevel: gradeLevel || 'Grade 9',
        members,
        discriminator: generateTeamDiscriminator(),
        createdAt: new Date(),
        completionPercentage: 0,
        totalScore: 0,
      };

      setCurrentTeam(newTeam);
      setIsAppInitialized(true);
      router.replace('/(tabs)');
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F9F9F9',
    },
    safeArea: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      padding: 20,
    },
    header: {
      marginBottom: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: '#000',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: '#666',
    },
    stepIndicator: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    step: {
      flex: 1,
      height: 8,
      borderRadius: 4,
      marginHorizontal: 4,
      backgroundColor: '#E5E5EA',
    },
    stepActive: {
      backgroundColor: '#007AFF',
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: '#000',
      marginBottom: 8,
      marginTop: 12,
    },
    membersList: {
      marginTop: 12,
      marginBottom: 16,
    },
    memberItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#FFF',
      padding: 12,
      borderRadius: 8,
      marginBottom: 8,
      borderLeftWidth: 4,
      borderLeftColor: '#007AFF',
    },
    memberName: {
      fontSize: 14,
      fontWeight: '500',
      color: '#000',
    },
    removeBtn: {
      color: '#FF3B30',
      fontWeight: '600',
    },
    inputContainer: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 12,
    },
    input: {
      flex: 1,
    },
    buttonsContainer: {
      gap: 8,
      marginTop: 24,
    },
    preview: {
      marginTop: 20,
    },
    previewLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000',
      marginBottom: 12,
    },
    previewContent: {
      backgroundColor: '#FFF',
      padding: 16,
      borderRadius: 12,
    },
    previewRow: {
      marginBottom: 12,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#E5E5EA',
    },
    previewRowLast: {
      borderBottomWidth: 0,
      marginBottom: 0,
      paddingBottom: 0,
    },
    previewLabel2: {
      fontSize: 12,
      color: '#666',
      marginBottom: 4,
    },
    previewValue: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000',
    },
    discriminator: {
      backgroundColor: '#F0F0F0',
      padding: 8,
      borderRadius: 6,
      fontFamily: 'monospace',
      fontSize: 18,
      letterSpacing: 2,
    },
  });

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>{t('teamSetup.welcomeTitle')}</Text>
            <Text style={styles.subtitle}>{t('teamSetup.welcomeSubtitle')}</Text>
          </View>

          <View style={styles.stepIndicator}>
            <View
              style={[styles.step, step === 'basic' || step === 'members' || step === 'confirm' ? styles.stepActive : {}]}
            />
            <View style={[styles.step, step === 'members' || step === 'confirm' ? styles.stepActive : {}]} />
            <View style={[styles.step, step === 'confirm' ? styles.stepActive : {}]} />
          </View>

          {step === 'basic' && (
            <>
              <Text style={styles.label}>{t('teamSetup.teamNameLabel')}</Text>
              <TextInput
                placeholder={t('teamSetup.teamNamePlaceholder')}
                value={teamName}
                onChangeText={setTeamName}
              />

              <Text style={styles.label}>{t('teamSetup.gradeLevelLabel')}</Text>
              <TextInput
                placeholder={t('teamSetup.gradeLevelPlaceholder')}
                value={gradeLevel}
                onChangeText={setGradeLevel}
              />

              <View style={styles.buttonsContainer}>
                <Button
                  title={t('teamSetup.nextButton')}
                  onPress={() => setStep('members')}
                  disabled={!teamName.trim()}
                />
              </View>
            </>
          )}

          {step === 'members' && (
            <>
              <Text style={styles.label}>{t('teamSetup.membersLabel')}</Text>
              <Text style={styles.subtitle}>{t('teamSetup.membersDescription')}</Text>

              <View style={styles.inputContainer}>
                <TextInput
                  placeholder={t('teamSetup.memberNamePlaceholder')}
                  value={currentMemberName}
                  onChangeText={setCurrentMemberName}
                  style={styles.input}
                />
                <Button title={t('teamSetup.addButton')} onPress={handleAddMember} size="small" />
              </View>

              {members.length > 0 && (
                <View style={styles.membersList}>
                  {members.map((member) => (
                    <View key={member.id} style={styles.memberItem}>
                      <Text style={styles.memberName}>{member.firstName}</Text>
                      <Text
                        style={styles.removeBtn}
                        onPress={() => handleRemoveMember(member.id)}
                      >
                        {t('teamSetup.removeButton')}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              <Badge label={`${members.length} ${members.length === 1 ? 'member' : 'members'}`} />

              <View style={styles.buttonsContainer}>
                <Button title={t('teamSetup.backButton')} onPress={() => setStep('basic')} variant="secondary" />
                <Button
                  title={t('teamSetup.reviewButton')}
                  onPress={() => setStep('confirm')}
                  disabled={members.length === 0}
                />
              </View>
            </>
          )}

          {step === 'confirm' && (
            <>
              <Text style={styles.label}>{t('teamSetup.teamInfoTitle')}</Text>
              <View style={styles.previewContent}>
                <View style={styles.previewRow}>
                  <Text style={styles.previewLabel2}>{t('teamSetup.teamName')}</Text>
                  <Text style={styles.previewValue}>{teamName}</Text>
                </View>
                <View style={styles.previewRow}>
                  <Text style={styles.previewLabel2}>{t('teamSetup.gradeLevel')}</Text>
                  <Text style={styles.previewValue}>{gradeLevel || 'Grade 9'}</Text>
                </View>
                <View style={styles.previewRowLast}>
                  <Text style={styles.previewLabel2}>{t('teamSetup.discriminator')}</Text>
                  <Text style={styles.discriminator}>{generateTeamDiscriminator()}</Text>
                </View>
              </View>

              <View style={styles.buttonsContainer}>
                <Button title={t('teamSetup.backButton')} onPress={() => setStep('members')} variant="secondary" />
                <Button
                  title={t('teamSetup.createTeamButton')}
                  onPress={handleCreateTeam}
                  disabled={!teamName.trim() || members.length === 0}
                />
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
