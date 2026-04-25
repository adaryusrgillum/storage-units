import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import UnitCard from '../components/UnitCard';

export default function UnitsScreen({ navigation }) {
  const { units } = useApp();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>All Storage Units</Text>
        <Text style={styles.subheader}>{units.length} units • {units.filter(u => u.occupied).length} occupied</Text>
        {units.map((unit) => (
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
});
