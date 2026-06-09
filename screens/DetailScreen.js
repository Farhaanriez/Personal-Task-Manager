import React from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, TouchableOpacity,
} from 'react-native';

const CATEGORY_COLORS = {
  Kuliah:     '#e94560',
  Pribadi:    '#0f9b8e',
  Organisasi: '#f5a623',
};

export default function DetailScreen({ navigation, route }) {
  const taskData = route?.params?.taskData ?? null;
  if (!taskData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Data Tidak Ditemukan</Text>
        <Text style={styles.errorMessage}>
          Data tugas tidak tersedia atau sudah dihapus.
        </Text>
        <TouchableOpacity
          style={styles.backBtnError}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnErrorText}>← Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const categoryColor = CATEGORY_COLORS[taskData.category] ?? '#7f8c8d';

  // Format tanggal ke format Indonesia
  const formattedDate = taskData.createdAt
    ? new Date(taskData.createdAt).toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric',
        month: 'long',   day: 'numeric',
      })
    : '-';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Status Banner */}
      <View style={[
        styles.statusBanner,
        { backgroundColor: taskData.isDone ? '#0f9b8e22' : '#e9456022' }
      ]}>
        <View style={[
          styles.statusDot,
          { backgroundColor: taskData.isDone ? '#0f9b8e' : '#e94560' }
        ]} />
        <Text style={[
          styles.statusText,
          { color: taskData.isDone ? '#0f9b8e' : '#e94560' }
        ]}>
          {taskData.isDone ? '✓  Tugas Selesai' : '○  Belum Selesai'}
        </Text>
      </View>

      {/* Badge Kategori */}
      <View style={[
        styles.categoryBadge,
        { backgroundColor: categoryColor + '22', borderColor: categoryColor }
      ]}>
        <Text style={[styles.categoryText, { color: categoryColor }]}>
          {taskData.category}
        </Text>
      </View>

      {/* Judul — dicoret jika selesai */}
      <Text style={[styles.title, taskData.isDone && styles.titleDone]}>
        {taskData.title}
      </Text>

      <View style={styles.divider} />

      {/* Deskripsi Lengkap */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>📝 Deskripsi Lengkap</Text>
        <Text style={styles.descriptionText}>{taskData.description}</Text>
      </View>

      {/* Info Grid 2 Kolom — Flexbox + flexWrap */}
      <View style={styles.infoGrid}>
        <InfoCard icon="🏷️" label="Kategori" value={taskData.category} valueColor={categoryColor} />
        <InfoCard
          icon="📌" label="Status"
          value={taskData.isDone ? 'Selesai' : 'Belum Selesai'}
          valueColor={taskData.isDone ? '#0f9b8e' : '#e94560'}
        />
        <InfoCard icon="📅" label="Dibuat"    value={formattedDate} />
        <InfoCard icon="🔑" label="ID Tugas"  value={`#${taskData.id}`} />
      </View>

      {/* KONSEP: navigation.goBack() (PDF Navigation hal.2) */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
        activeOpacity={0.85}
      >
        <Text style={styles.backBtnText}>← Kembali ke Daftar</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

// Komponen kecil kartu info
function InfoCard({ icon, label, value, valueColor }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, valueColor && { color: valueColor }]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d1a' },
  content:   { padding: 20, paddingBottom: 40 },

  statusBanner: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 10, marginBottom: 16 },
  statusDot:    { width: 10, height: 10, borderRadius: 5 },
  statusText:   { fontSize: 14, fontWeight: '700' },

  categoryBadge: { alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, marginBottom: 14 },
  categoryText:  { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },

  title:     { fontSize: 26, fontWeight: '800', color: '#e0e0f0', lineHeight: 34, marginBottom: 20 },
  titleDone: { textDecorationLine: 'line-through', color: '#5a5a7a' },

  divider: { height: 1, backgroundColor: '#2d2d44', marginBottom: 24 },

  section:        { marginBottom: 28 },
  sectionLabel:   { fontSize: 12, fontWeight: '700', color: '#7070a0', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  descriptionText:{ fontSize: 15, color: '#c0c0d8', lineHeight: 24, backgroundColor: '#1a1a2e', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#2d2d44' },

  // Grid info 2 kolom menggunakan flexWrap
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32 },
  infoCard: { width: '47%', backgroundColor: '#1a1a2e', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#2d2d44', gap: 4 },
  infoIcon:  { fontSize: 20, marginBottom: 4 },
  infoLabel: { fontSize: 11, color: '#5a5a7a', textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: '600' },
  infoValue: { fontSize: 13, color: '#c0c0d8', fontWeight: '700' },

  backBtn:      { backgroundColor: '#1a1a2e', borderWidth: 1.5, borderColor: '#e94560', borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  backBtnText:  { color: '#e94560', fontSize: 15, fontWeight: '700' },

  // Error state
  errorContainer: { flex: 1, backgroundColor: '#0d0d1a', alignItems: 'center', justifyContent: 'center', padding: 40, gap: 12 },
  errorIcon:       { fontSize: 48 },
  errorTitle:      { fontSize: 20, fontWeight: '800', color: '#e0e0f0' },
  errorMessage:    { fontSize: 14, color: '#7070a0', textAlign: 'center', lineHeight: 20 },
  backBtnError:    { marginTop: 12, backgroundColor: '#e94560', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 10 },
  backBtnErrorText:{ color: '#fff', fontWeight: '700', fontSize: 14 },
});