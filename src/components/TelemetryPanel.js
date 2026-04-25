import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function Metric({ icon, label, value, unit, color, alert }) {
  return (
    <View style={[styles.metric, alert && styles.metricAlert]}>
      <Ionicons name={icon} size={20} color={color || '#94a3b8'} />
      <Text style={styles.metricValue}>
        {value}
        <Text style={styles.metricUnit}> {unit}</Text>
      </Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

export default function TelemetryPanel({ telemetry }) {
  const batteryAlert = telemetry.battery < 20;
  const tempAlert = telemetry.temperature > 80 || telemetry.temperature < 40;
  const humAlert = telemetry.humidity > 70;
  const vibAlert = telemetry.vibration > 0.12;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Telemetry</Text>
      <View style={styles.grid}>
        <Metric
          icon="thermometer-outline"
          label="Temperature"
          value={telemetry.temperature}
          unit="°F"
          color={tempAlert ? '#ef4444' : '#0ea5e9'}
          alert={tempAlert}
        />
        <Metric
          icon="water-outline"
          label="Humidity"
          value={telemetry.humidity}
          unit="%"
          color={humAlert ? '#ef4444' : '#0ea5e9'}
          alert={humAlert}
        />
        <Metric
          icon="battery-half-outline"
          label="Battery"
          value={telemetry.battery}
          unit="%"
          color={batteryAlert ? '#ef4444' : '#10b981'}
          alert={batteryAlert}
        />
        <Metric
          icon="pulse-outline"
          label="Vibration"
          value={telemetry.vibration}
          unit="g"
          color={vibAlert ? '#ef4444' : '#a855f7'}
          alert={vibAlert}
        />
      </View>
      <View style={styles.statusRow}>
        <View style={styles.statusItem}>
          <Ionicons
            name={telemetry.doorOpen ? 'door-open-outline' : 'door-closed-outline'}
            size={18}
            color={telemetry.doorOpen ? '#f59e0b' : '#10b981'}
          />
          <Text style={styles.statusText}>
            Door {telemetry.doorOpen ? 'Open' : 'Closed'}
          </Text>
        </View>
        <View style={styles.statusItem}>
          <Ionicons
            name={telemetry.light ? 'sunny-outline' : 'moon-outline'}
            size={18}
            color={telemetry.light ? '#f59e0b' : '#94a3b8'}
          />
          <Text style={styles.statusText}>
            Light {telemetry.light ? 'On' : 'Off'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 12,
  },
  metric: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  metricAlert: {
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  metricValue: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 6,
  },
  metricUnit: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '400',
  },
  metricLabel: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 2,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    color: '#cbd5e1',
    fontSize: 12,
  },
});
