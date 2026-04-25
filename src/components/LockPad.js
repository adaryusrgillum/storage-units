import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LockPad({ correctPin, onSuccess, onCancel }) {
  const [entered, setEntered] = useState('');
  const [error, setError] = useState(false);

  const handlePress = (digit) => {
    if (entered.length >= 4) return;
    setError(false);
    setEntered((prev) => prev + digit);
  };

  const handleDelete = () => {
    setEntered((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleSubmit = () => {
    if (entered === correctPin) {
      Vibration.vibrate(50);
      onSuccess();
      setEntered('');
    } else {
      Vibration.vibrate([0, 100, 50, 100]);
      setError(true);
      setEntered('');
    }
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter PIN</Text>
      <View style={styles.dots}>
        {[0, 1, 2, 3].map((i) => (
          <View
            key={i}
            style={[
              styles.dot,
              entered.length > i && styles.dotFilled,
              error && styles.dotError,
            ]}
          />
        ))}
      </View>
      {error && <Text style={styles.errorText}>Incorrect PIN</Text>}

      <View style={styles.pad}>
        {digits.map((d, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.key, d === '' && styles.keyEmpty]}
            onPress={() => {
              if (d === 'del') handleDelete();
              else if (d !== '') handlePress(d);
            }}
            activeOpacity={0.7}
            disabled={d === ''}
          >
            {d === 'del' ? (
              <Ionicons name="backspace-outline" size={24} color="#f8fafc" />
            ) : (
              <Text style={styles.keyText}>{d}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.submitBtn, entered.length !== 4 && styles.submitDisabled]}
          onPress={handleSubmit}
          disabled={entered.length !== 4}
        >
          <Text style={styles.submitText}>Unlock</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  label: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dots: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#475569',
  },
  dotFilled: {
    backgroundColor: '#0ea5e9',
    borderColor: '#0ea5e9',
  },
  dotError: {
    backgroundColor: '#ef4444',
    borderColor: '#ef4444',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 13,
    marginBottom: 12,
  },
  pad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 280,
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },
  key: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyEmpty: {
    backgroundColor: 'transparent',
  },
  keyText: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
  cancelBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#334155',
  },
  cancelText: {
    color: '#f8fafc',
    fontWeight: '600',
  },
  submitBtn: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#0ea5e9',
  },
  submitDisabled: {
    backgroundColor: '#334155',
  },
  submitText: {
    color: '#fff',
    fontWeight: '700',
  },
});
