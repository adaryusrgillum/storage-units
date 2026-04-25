import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const statusConfig = {
  locked: { color: '#10b981', icon: 'lock-closed', bg: 'rgba(16,185,129,0.12)' },
  unlocked: { color: '#f59e0b', icon: 'lock-open', bg: 'rgba(245,158,11,0.12)' },
  alarm: { color: '#ef4444', icon: 'warning', bg: 'rgba(239,68,68,0.12)' },
};

export default function UnitCard({ unit, onPress }) {
  const s = statusConfig[unit.status] || statusConfig.locked;
  const isAlert = unit.telemetry.battery < 20 || (unit.telemetry.doorOpen && unit.status === 'locked');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.statusBar, { backgroundColor: s.color }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{unit.name}</Text>
          <View style={[styles.badge, { backgroundColor: s.bg }]}>
            <Ionicons name={s.icon} size={14} color={s.color} />
            <Text style={[styles.badgeText, { color: s.color }]}>
              {unit.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <Text style={styles.subtitle}>
          {unit.size} • {unit.climateControlled ? 'Climate Controlled' : 'Standard'}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.renter}>
            {unit.occupied ? unit.renterName : 'Vacant'}
          </Text>
          {isAlert && (
            <View style={styles.alertDot}>
              <Ionicons name="alert-circle" size={18} color="#ef4444" />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  statusBar: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    color: '#f8fafc',
    fontSize: 17,
    fontWeight: '700',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    gap: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  renter: {
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: '500',
  },
  alertDot: {
    marginLeft: 8,
  },
});
