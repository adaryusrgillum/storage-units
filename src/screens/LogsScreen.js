import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

function LogItem({ log }) {
  const date = new Date(log.timestamp);
  const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = date.toLocaleDateString();

  const actionColor =
    log.action.includes('Unlocked') ? '#f59e0b' :
    log.action.includes('Locked') ? '#10b981' :
    log.action.includes('Alarm') ? '#ef4444' : '#94a3b8';

  return (
    <View style={styles.logRow}>
      <View style={[styles.iconWrap, { backgroundColor: `${actionColor}20` }]}>
        <Ionicons
          name={
            log.action.includes('Unlocked') ? 'lock-open-outline' :
            log.action.includes('Locked') ? 'lock-closed-outline' :
            log.action.includes('Alarm') ? 'warning-outline' : 'ellipsis-horizontal-outline'
          }
          size={16}
          color={actionColor}
        />
      </View>
      <View style={styles.logBody}>
        <Text style={styles.logTitle}>
          {log.action} — <Text style={styles.logUnit}>{log.unitId}</Text>
        </Text>
        <Text style={styles.logMeta}>
          {log.method} • {log.user}
        </Text>
      </View>
      <View style={styles.logTime}>
        <Text style={styles.timeText}>{timeStr}</Text>
        <Text style={styles.dateText}>{dateStr}</Text>
      </View>
    </View>
  );
}

export default function LogsScreen() {
  const { logs } = useApp();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>Access Logs</Text>
        <Text style={styles.subheader}>{logs.length} events recorded</Text>
        {logs.map((log) => (
          <LogItem key={log.id} log={log} />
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
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logBody: {
    flex: 1,
  },
  logTitle: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '600',
  },
  logUnit: {
    color: '#94a3b8',
    fontWeight: '400',
  },
  logMeta: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 2,
  },
  logTime: {
    alignItems: 'flex-end',
  },
  timeText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '600',
  },
  dateText: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 1,
  },
});
