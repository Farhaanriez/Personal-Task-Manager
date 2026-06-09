import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Alert,
  useWindowDimensions,  
} from 'react-native';

const FILTERS = [
  { key: 'all',    label: 'Semua'   },
  { key: 'undone', label: 'Belum'   },
  { key: 'done',   label: 'Selesai' },
];

const CATEGORY_COLORS = {
  Kuliah:     '#e94560',
  Pribadi:    '#0f9b8e',
  Organisasi: '#f5a623',
};

export default function HomeScreen({ navigation, tasks, onToggleDone, onDeleteTask }) {

  const [activeFilter, setActiveFilter] = useState('all');

  const { width } = useWindowDimensions();
  const isTablet = width >= 768; 
  const filteredTasks = useMemo(() => {
    if (activeFilter === 'done')   return tasks.filter((t) => t.isDone);
    if (activeFilter === 'undone') return tasks.filter((t) => !t.isDone);
    return tasks; 
  }, [tasks, activeFilter]);

  const handleDelete = (taskId, taskTitle) => {
    console.log('handleDelete dipanggil:', taskId, taskTitle);
    Alert.alert(
      'Hapus Tugas',                    
      `Yakin hapus "${taskTitle}"?`,   
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',           
          onPress: () => onDeleteTask(taskId), 
        },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const categoryColor = CATEGORY_COLORS[item.category] ?? '#7f8c8d';
    const cardWidth = isTablet ? '48%' : '100%';

    return (
      <Pressable
        style={[styles.card, { width: cardWidth }]}
        onPress={() =>
          navigation.navigate('Detail', { taskData: item })
        }
        android_ripple={{ color: '#2d2d44' }} 
      >
        <View style={styles.cardHeader}>
          <View style={[
            styles.categoryBadge,
            { backgroundColor: categoryColor + '22', borderColor: categoryColor }
          ]}>
            <Text style={[styles.categoryText, { color: categoryColor }]}>
              {item.category}
            </Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.iconBtn, item.isDone && styles.iconBtnDone]}
              onPress={(e) => {
                e.stopPropagation();
                onToggleDone(item.id)}} 
              activeOpacity={0.7}
            >
              <Text style={styles.iconBtnText}>
                {item.isDone ? '✓' : '○'}
              </Text>
            </TouchableOpacity>

            {/* TOMBOL HAPUS */}
            <TouchableOpacity
              style={[styles.iconBtn, styles.iconBtnDelete]}
              onPress={(e) => {
                e.stopPropagation();
                handleDelete(item.id, item.title)
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.iconBtnText}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Judul task — dicoret jika sudah selesai */}
        <Text
          style={[styles.cardTitle, item.isDone && styles.cardTitleDone]}
          numberOfLines={2}
        >
          {item.title}
        </Text>

        {/* Deskripsi singkat (max 2 baris) */}
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Footer: status + hint tap */}
        <View style={styles.cardFooter}>
          <View style={[
            styles.statusDot,
            { backgroundColor: item.isDone ? '#0f9b8e' : '#e94560' }
          ]} />
          <Text style={[
            styles.statusText,
            { color: item.isDone ? '#0f9b8e' : '#e94560' }
          ]}>
            {item.isDone ? 'Selesai' : 'Belum Selesai'}
          </Text>
          <Text style={styles.tapHint}>Tap untuk detail →</Text>
        </View>
      </Pressable>
    );
  };

  // ── Header FlatList: Summary + Filter ───────────────────
  const ListHeader = () => (
    <View>
      {/* Chip ringkasan jumlah task */}
      <View style={styles.summary}>
        <SummaryChip label="Total"   value={tasks.length}                        color="#a0a0c0" />
        <SummaryChip label="Belum"   value={tasks.filter(t => !t.isDone).length} color="#e94560" />
        <SummaryChip label="Selesai" value={tasks.filter(t => t.isDone).length}  color="#0f9b8e" />
      </View>

      {/* Tombol Filter */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.filterBtn, activeFilter === f.key && styles.filterBtnActive]}
            onPress={() => setActiveFilter(f.key)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.filterText,
              activeFilter === f.key && styles.filterTextActive
            ]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const ListEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyText}>
        {activeFilter === 'all'
          ? 'Belum ada tugas.\nTekan tombol + untuk menambah!'
          : `Tidak ada tugas "${FILTERS.find(f => f.key === activeFilter)?.label}".`
        }
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredTasks}               // Array yang ditampilkan
        keyExtractor={(item) => item.id}   // Key unik tiap item
        renderItem={renderItem}            // Fungsi render tiap kartu
        ListHeaderComponent={ListHeader}   // Komponen di atas list
        ListEmptyComponent={ListEmpty}     // Tampilan jika list kosong
        contentContainerStyle={[
          styles.listContent,
          // ── KONSEP: Responsive Layout (PDF Navigation hal.8) ──
          // Tablet: flexDirection row + flexWrap wrap = grid 2 kolom
          // HP: default column = 1 kolom
          isTablet && styles.listContentTablet,
        ]}
        showsVerticalScrollIndicator={false}
      />

      {/* ── FAB: Tombol Tambah Tugas ──────────────────────
          TouchableOpacity → navigasi ke Form Screen
          Tidak perlu kirim data (form kosong untuk task baru)
      ─────────────────────────────────────────────────── */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Form')} // Pindah ke FormScreen
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>+ Tambah Tugas</Text>
      </TouchableOpacity>
    </View>
  );
}

// ── Komponen kecil untuk summary chip ───────────────────────
function SummaryChip({ label, value, color }) {
  return (
    <View style={[styles.chip, { borderColor: color + '55' }]}>
      <Text style={[styles.chipValue, { color }]}>{value}</Text>
      <Text style={styles.chipLabel}>{label}</Text>
    </View>
  );
}

// ══════════════════════════════════════════════════════════════
// STYLESHEET
// KONSEP: StyleSheet.create() (PDF Fundamental hal.5)
// Menggunakan Flexbox untuk semua layout
// ══════════════════════════════════════════════════════════════
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // Ambil seluruh ruang layar
    backgroundColor: '#0d0d1a',
  },

  // ── List layout ─────────────────────────────────────────
  listContent: {
    padding: 16,
    paddingBottom: 100,         // Ruang untuk FAB di bawah
  },
  // Tablet: aktifkan flexWrap agar item bisa pindah ke baris baru
  listContentTablet: {
    flexDirection: 'row',       // Item berjajar horizontal
    flexWrap: 'wrap',           // Pindah baris jika penuh
    justifyContent: 'space-between',
  },

  // ── Summary chips ────────────────────────────────────────
  summary: {
    flexDirection: 'row',       // 3 chip berjajar horizontal
    gap: 10,
    marginBottom: 16,
  },
  chip: {
    flex: 1,                    // Lebar sama rata
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
  },
  chipValue: { fontSize: 22, fontWeight: '800' },
  chipLabel: { fontSize: 11, color: '#7070a0', marginTop: 2 },

  // ── Filter bar ──────────────────────────────────────────
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2d2d44',
  },
  filterBtnActive: { backgroundColor: '#e94560', borderColor: '#e94560' },
  filterText:       { color: '#7070a0', fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: '#fff' },

  // ── Card tugas ───────────────────────────────────────────
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2d2d44',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,               // Shadow di Android
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  actionButtons: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#2d2d44',
    alignItems: 'center', justifyContent: 'center',
  },
  iconBtnDone:   { backgroundColor: '#0f9b8e' },
  iconBtnDelete: { backgroundColor: '#2d1a1a' },
  iconBtnText:   { color: '#fff', fontSize: 13, fontWeight: '700' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#e0e0f0', marginBottom: 6, lineHeight: 22 },
  cardTitleDone: { textDecorationLine: 'line-through', color: '#5a5a7a' }, // Teks dicoret
  cardDescription: { fontSize: 13, color: '#7070a0', lineHeight: 19, marginBottom: 12 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot:  { width: 7, height: 7, borderRadius: 4 },
  statusText: { fontSize: 12, fontWeight: '600' },
  tapHint:    { fontSize: 11, color: '#4a4a6a', marginLeft: 'auto' },

  // ── Empty state ──────────────────────────────────────────
  emptyContainer: { alignItems: 'center', paddingTop: 60, gap: 14 },
  emptyIcon: { fontSize: 52 },
  emptyText: { color: '#5a5a7a', textAlign: 'center', fontSize: 15, lineHeight: 22 },

  // ── FAB ──────────────────────────────────────────────────
  fab: {
    position: 'absolute',       // Melayang di atas konten
    bottom: 24, left: 24, right: 24,
    backgroundColor: '#e94560',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },
  fabText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
});