import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import UnitCard from '../components/UnitCard';

export default function HomeScreen({ navigation }) {
  const { units, simulateTelemetry, getAlertCount } = useApp();

  useEffect(() => {
    const interval = setInterval(() => {
      simulateTelemetry();
    }, 3000);
    return () => clearInterval(interval);
  }, [simulateTelemetry]);

  const total = units.length;
  const occupied = units.filter((u) => u.occupied).length;
  const unlocked = units.filter((u) => u.status === 'unlocked').length;
  const alerts = getAlertCount();

  const recentUnits = units.slice(0, 3);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Storage Units</Text>
            <Text style={styles.subtitle}>Digital Facility Manager</Text>
          </View>
          <TouchableOpacity style={styles.alertBtn} onPress={() => navigation.navigate('Logs')}>
            <Ionicons name="notifications-outline" size={22} color="#f8fafc" />
            {alerts > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{alerts}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{total}</Text>
            <Text style={styles.statLabel}>Total Units</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{occupied}</Text>
            <Text style={styles.statLabel}>Occupied</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, unlocked > 0 && { color: '#f59e0b' }]}>{unlocked}</Text>
            <Text style={styles.statLabel}>Unlocked</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, alerts > 0 && { color: '#ef4444' }]}>{alerts}</Text>
            <Text style={styles.statLabel}>Alerts</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Units</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Units')}>
            <Text style={styles.sectionLink}>View All</Text>
          </TouchableOpacity>
        </View>

        {recentUnits.map((unit) => (
          <UnitCard
            key={unit.id}
            unit={unit}
            onPress={() => navigation.navigate('UnitDetail', { unitId: unit.id })}
          />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 2,
  },
  alertBtn: {
    padding: 10,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0f172a',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  statValue: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionLink: {
    color: '#0ea5e9',
    fontSize: 13,
    fontWeight: '600',
  },
});
