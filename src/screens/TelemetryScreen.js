import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

function MiniTelemetry({ unit }) {
  const t = unit.telemetry;
  const alerts = [
    t.battery < 20 && 'Low battery',
    t.temperature > 80 && 'High temp',
    t.temperature < 40 && 'Low temp',
    t.humidity > 70 && 'High humidity',
    t.vibration > 0.12 && 'Motion detected',
    t.doorOpen && unit.status === 'locked' && 'Door breach',
  ].filter(Boolean);

  return (
    <View style={styles.miniCard}>
      <View style={styles.miniHeader}>
        <Text style={styles.miniTitle}>{unit.name}</Text>
        {alerts.length > 0 && <Ionicons name="alert-circle" size={18} color="#ef4444" />}
      </View>
      <View style={styles.miniGrid}>
        <View style={styles.miniItem}>
          <Ionicons name="thermometer-outline" size={14} color="#0ea5e9" />
          <Text style={styles.miniValue}>{t.temperature}°F</Text>
        </View>
        <View style={styles.miniItem}>
          <Ionicons name="water-outline" size={14} color="#0ea5e9" />
          <Text style={styles.miniValue}>{t.humidity}%</Text>
        </View>
        <View style={styles.miniItem}>
          <Ionicons name="battery-half-outline" size={14} color={t.battery < 20 ? '#ef4444' : '#10b981'} />
          <Text style={[styles.miniValue, t.battery < 20 && { color: '#ef4444' }]}>{t.battery}%</Text>
        </View>
        <View style={styles.miniItem}>
          <Ionicons name="pulse-outline" size={14} color="#a855f7" />
          <Text style={styles.miniValue}>{t.vibration}g</Text>
        </View>
      </View>
      {alerts.length > 0 && (
        <View style={styles.alertRow}>
          {alerts.map((a, i) => (
            <Text key={i} style={styles.alertChip}>⚠ {a}</Text>
          ))}
        </View>
      )}
    </View>
  );
}

export default function TelemetryScreen() {
  const { units, simulateTelemetry } = useApp();

  useEffect(() => {
    const interval = setInterval(() => {
      simulateTelemetry();
    }, 2000);
    return () => clearInterval(interval);
  }, [simulateTelemetry]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>Telemetry Center</Text>
        <Text style={styles.subheader}>Real-time sensor data across all units</Text>
        {units.map((unit) => (
          <MiniTelemetry key={unit.id} unit={unit} />
        ))}
      </ScrollView>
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
  header: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subheader: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 16,
  },
  miniCard: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  miniHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  miniTitle: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '700',
  },
  miniGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  miniItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: '22%',
  },
  miniValue: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '600',
  },
  alertRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  alertChip: {
    color: '#ef4444',
    fontSize: 11,
    fontWeight: '600',
    backgroundColor: 'rgba(239,68,68,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
});
