import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,      
  Platform,                  
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

const CATEGORIES = ['Kuliah', 'Pribadi', 'Organisasi'];

export default function FormScreen({ navigation, onAddTask }) {

  const [title, setTitle]             = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory]       = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Judul tugas tidak boleh kosong.';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Judul tugas minimal 3 karakter.';
    }

    if (!description.trim()) {
      newErrors.description = 'Deskripsi tidak boleh kosong.';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Deskripsi minimal 10 karakter.';
    }

    if (!category) {
      newErrors.category = 'Pilih salah satu kategori.';
    }

    setErrors(newErrors); 
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const newTask = {
      id: Date.now().toString(), // ID unik dari timestamp
      title: title.trim(),
      description: description.trim(),
      category,
      isDone: false,             // Default: belum selesai
      createdAt: new Date().toISOString(),
    };

    onAddTask(newTask);

    navigation.goBack();
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Tugas Baru</Text>
            <Text style={styles.formSubtitle}>
              Isi detail tugas yang ingin kamu selesaikan.
            </Text>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Judul Tugas <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[
                styles.input,
                errors.title && styles.inputError  // Border merah jika error
              ]}
              placeholder="Contoh: Buat laporan praktikum"
              placeholderTextColor="#4a4a6a"
              value={title}                         // ← Controlled: terikat state
              onChangeText={(text) => {             // ← Tiap karakter berubah
                setTitle(text);
                clearError('title');               // Hapus error saat mengetik
              }}
              maxLength={80}
              returnKeyType="next"
            />
            {/* Error message — muncul HANYA jika errors.title ada */}
            {errors.title ? (
              <Text style={styles.errorText}>⚠ {errors.title}</Text>
            ) : null}
            <Text style={styles.charCount}>{title.length}/80</Text>
          </View>

          {/* ════════════════════════════════════════════
              FIELD 2: DESKRIPSI
              multiline={true} → seperti textarea di web
          ════════════════════════════════════════════ */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Deskripsi Tugas <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.inputMultiline,             // Tinggi lebih besar
                errors.description && styles.inputError
              ]}
              placeholder="Jelaskan tugas secara singkat... (min. 10 karakter)"
              placeholderTextColor="#4a4a6a"
              value={description}
              onChangeText={(text) => {
                setDescription(text);
                clearError('description');
              }}
              multiline={true}                     // ← Input multi-baris
              numberOfLines={4}
              textAlignVertical="top"              // Kursor mulai dari atas
              maxLength={300}
            />
            {errors.description ? (
              <Text style={styles.errorText}>⚠ {errors.description}</Text>
            ) : null}
            <Text style={styles.charCount}>{description.length}/300</Text>
          </View>

          {/* ════════════════════════════════════════════
              FIELD 3: KATEGORI (Pill Selector)
              Bukan TextInput biasa, tapi tombol pilihan
              yang lebih user-friendly
          ════════════════════════════════════════════ */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Kategori <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.categoryRow}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryPill,
                    category === cat && styles.categoryPillActive, // Aktif jika dipilih
                  ]}
                  onPress={() => {
                    setCategory(cat);
                    clearError('category');
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.categoryPillText,
                    category === cat && styles.categoryPillTextActive,
                  ]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {errors.category ? (
              <Text style={styles.errorText}>⚠ {errors.category}</Text>
            ) : null}
          </View>

          {/* Preview mini sebelum submit */}
          {title.trim().length >= 3 && category ? (
            <View style={styles.previewCard}>
              <Text style={styles.previewLabel}>Preview Tugas</Text>
              <Text style={styles.previewTitle}>{title}</Text>
              <Text style={styles.previewCategory}>{category}</Text>
            </View>
          ) : null}

          {/* ── Tombol Submit ──────────────────────────
              Hanya bisa berhasil jika validate() = true
          ─────────────────────────────────────────── */}
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
            activeOpacity={0.85}
          >
            <Text style={styles.submitBtnText}>Simpan Tugas</Text>
          </TouchableOpacity>

          {/* Tombol Batal */}
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelBtnText}>Batal</Text>
          </TouchableOpacity>

        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex:      { flex: 1, backgroundColor: '#0d0d1a' },
  container: { flex: 1, backgroundColor: '#0d0d1a' },
  scrollContent: { padding: 20, paddingBottom: 40 },

  formHeader:    { marginBottom: 28 },
  formTitle:     { fontSize: 26, fontWeight: '800', color: '#e0e0f0', marginBottom: 6 },
  formSubtitle:  { fontSize: 14, color: '#7070a0', lineHeight: 20 },

  fieldGroup: { marginBottom: 24 },
  label: {
    fontSize: 13, fontWeight: '700', color: '#a0a0c0',
    marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8,
  },
  required: { color: '#e94560' },

  // TextInput dasar
  input: {
    backgroundColor: '#1a1a2e',
    borderWidth: 1.5,
    borderColor: '#2d2d44',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: '#e0e0f0',
  },
  inputError:     { borderColor: '#e94560' },       // Border merah saat error
  inputMultiline: { minHeight: 110, paddingTop: 13 },

  // Pesan error di bawah field
  errorText: { color: '#e94560', fontSize: 12, marginTop: 6, fontWeight: '500' },
  charCount: { color: '#4a4a6a', fontSize: 11, textAlign: 'right', marginTop: 4 },

  // Pill kategori
  categoryRow:          { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  categoryPill:         { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24, backgroundColor: '#1a1a2e', borderWidth: 1.5, borderColor: '#2d2d44' },
  categoryPillActive:   { backgroundColor: '#e94560', borderColor: '#e94560' },
  categoryPillText:     { color: '#7070a0', fontWeight: '600', fontSize: 14 },
  categoryPillTextActive: { color: '#fff' },

  // Preview card
  previewCard:     { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16, marginBottom: 24, borderLeftWidth: 3, borderLeftColor: '#e94560' },
  previewLabel:    { fontSize: 10, color: '#e94560', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  previewTitle:    { fontSize: 15, color: '#e0e0f0', fontWeight: '600', marginBottom: 4 },
  previewCategory: { fontSize: 12, color: '#7070a0' },

  // Tombol
  submitBtn: {
    backgroundColor: '#e94560', borderRadius: 14, paddingVertical: 16,
    alignItems: 'center', marginBottom: 12,
    shadowColor: '#e94560', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 10, elevation: 6,
  },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  cancelBtn:     { alignItems: 'center', paddingVertical: 14 },
  cancelBtnText: { color: '#5a5a7a', fontSize: 15, fontWeight: '600' },
});