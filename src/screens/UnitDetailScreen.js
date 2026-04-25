import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import TelemetryPanel from '../components/TelemetryPanel';
import LockPad from '../components/LockPad';

export default function UnitDetailScreen({ route, navigation }) {
  const { unitId } = route.params;
  const { units, updateUnitStatus } = useApp();
  const unit = units.find((u) => u.id === unitId);

  const [showLockPad, setShowLockPad] = useState(false);

  if (!unit) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Unit not found</Text>
      </SafeAreaView>
    );
  }

  const isLocked = unit.status === 'locked';

  const handleUnlockSuccess = () => {
    setShowLockPad(false);
    updateUnitStatus(unit.id, 'unlocked');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#f8fafc" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>{unit.name}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: isLocked ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)' },
            ]}
          >
            <Ionicons
              name={isLocked ? 'lock-closed' : 'lock-open'}
              size={16}
              color={isLocked ? '#10b981' : '#f59e0b'}
            />
            <Text style={[styles.statusText, { color: isLocked ? '#10b981' : '#f59e0b' }]}>
              {isLocked ? 'LOCKED' : 'UNLOCKED'}
            </Text>
          </View>
        </View>

        <Text style={styles.meta}>
          {unit.size} • {unit.climateControlled ? 'Climate Controlled' : 'Standard'} •{' '}
          {unit.occupied ? `Renter: ${unit.renterName}` : 'Vacant'}
        </Text>

        <TelemetryPanel telemetry={unit.telemetry} />

        <View style={styles.actions}>
          {isLocked ? (
            <TouchableOpacity style={styles.actionBtnPrimary} onPress={() => setShowLockPad(true)}>
              <Ionicons name="lock-open-outline" size={20} color="#fff" />
              <Text style={styles.actionBtnText}>Enter PIN to Unlock</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.actionBtnPrimary, { backgroundColor: '#10b981' }]}
              onPress={() => updateUnitStatus(unit.id, 'locked')}
            >
              <Ionicons name="lock-closed-outline" size={20} color="#fff" />
              <Text style={styles.actionBtnText}>Lock Unit</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <Modal visible={showLockPad} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Unlock {unit.name}</Text>
            <LockPad
              correctPin={unit.pinCode || '0000'}
              onSuccess={handleUnlockSuccess}
              onCancel={() => setShowLockPad(false)}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  scroll: {
    padding: 16,
    paddingBottom: 32,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  backText: {
    color: '#f8fafc',
    marginLeft: 6,
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '800',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  meta: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 20,
  },
  actions: {
    marginTop: 8,
  },
  actionBtnPrimary: {
    backgroundColor: '#0ea5e9',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1e293b',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalTitle: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  error: {
    color: '#ef4444',
    textAlign: 'center',
    marginTop: 40,
  },
});
