import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_UNITS, INITIAL_LOGS } from '../data/mockData';

const STORAGE_KEY_UNITS = '@storage_units_data';
const STORAGE_KEY_LOGS = '@storage_units_logs';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [units, setUnits] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedUnits = await AsyncStorage.getItem(STORAGE_KEY_UNITS);
        const storedLogs = await AsyncStorage.getItem(STORAGE_KEY_LOGS);
        if (storedUnits) {
          setUnits(JSON.parse(storedUnits));
        } else {
          setUnits(INITIAL_UNITS);
        }
        if (storedLogs) {
          setLogs(JSON.parse(storedLogs));
        } else {
          setLogs(INITIAL_LOGS);
        }
      } catch (e) {
        console.warn('Failed to load data', e);
        setUnits(INITIAL_UNITS);
        setLogs(INITIAL_LOGS);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY_UNITS, JSON.stringify(units)).catch(() => {});
    }
  }, [units, loading]);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs)).catch(() => {});
    }
  }, [logs, loading]);

  const addLog = useCallback((entry) => {
    setLogs((prev) => [{ id: Date.now(), ...entry }, ...prev].slice(0, 200));
  }, []);

  const updateUnitStatus = useCallback((unitId, status, user = 'Admin') => {
    setUnits((prev) =>
      prev.map((u) => {
        if (u.id !== unitId) return u;
        const method = status === 'locked' ? 'App Lock' : 'App Unlock';
        return {
          ...u,
          status,
          lastAccessed: new Date().toISOString(),
          telemetry: {
            ...u.telemetry,
            doorOpen: status === 'unlocked',
          },
        };
      })
    );
    addLog({
      unitId,
      action: status === 'locked' ? 'Locked' : 'Unlocked',
      method: 'App',
      timestamp: new Date().toISOString(),
      user,
    });
  }, [addLog]);

  const updateTelemetry = useCallback((unitId, updates) => {
    setUnits((prev) =>
      prev.map((u) => (u.id === unitId ? { ...u, telemetry: { ...u.telemetry, ...updates } } : u))
    );
  }, []);

  const simulateTelemetry = useCallback(() => {
    setUnits((prev) =>
      prev.map((u) => {
        const t = u.telemetry;
        const tempChange = (Math.random() - 0.5) * 0.4;
        const humChange = (Math.random() - 0.5) * 0.8;
        const vibChange = Math.random() > 0.95 ? Math.random() * 0.15 : Math.max(0, t.vibration + (Math.random() - 0.5) * 0.02);
        const batteryDrain = Math.random() > 0.8 ? 0.1 : 0;
        return {
          ...u,
          telemetry: {
            ...t,
            temperature: parseFloat((t.temperature + tempChange).toFixed(1)),
            humidity: Math.min(100, Math.max(0, Math.round(t.humidity + humChange))),
            vibration: parseFloat(vibChange.toFixed(3)),
            battery: Math.max(0, parseFloat((t.battery - batteryDrain).toFixed(1))),
          },
        };
      })
    );
  }, []);

  const getAlertCount = useCallback(() => {
    let count = 0;
    units.forEach((u) => {
      if (u.status === 'alarm') count++;
      if (u.telemetry.battery < 20) count++;
      if (u.telemetry.doorOpen && u.status === 'locked') count++;
    });
    return count;
  }, [units]);

  return (
    <AppContext.Provider
      value={{
        units,
        logs,
        loading,
        updateUnitStatus,
        updateTelemetry,
        simulateTelemetry,
        addLog,
        getAlertCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
