import React, { useCallback, useState, useRef } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import {
  StyleSheet, Text, View, FlatList, ActivityIndicator,
  TouchableOpacity, Alert, TextInput, Clipboard
} from 'react-native';
import Modal from 'react-native-modal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plus, ChevronRight, MapPin, Copy, LogOut, UtensilsCrossed } from 'lucide-react-native';
import api from '@/utils/api';
import * as Location from 'expo-location';

interface Group {
  id: number;
  name: string;
  invite_code: string;
  location_name: string;
}

interface PlaceSuggestion {
  place_id: string;
  description: string;
}

interface SelectedLocation {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

const ACCENT_COLORS = ['#C4A882', '#A89AAE', '#8BA89A', '#B8A090', '#96A8B8'];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [groups, setGroups] = useState<Group[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<'create' | 'join' | null>(null);
  const [groupName, setGroupName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
  const [searching, setSearching] = useState(false);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadGroups = async () => {
    try {
      const response = await api.get('/api/groups');
      setGroups(response.data);
    } catch (err: any) {
      if (err.response?.status === 401) {
        await AsyncStorage.removeItem('token');
        router.replace('/login' as any);
      } else {
        console.error('載入群組失敗', err);
      }
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadGroups();
    }, [])
  );

  const handleLogout = () => {
    Alert.alert('登出', '確定要登出嗎？', [
      { text: '取消', style: 'cancel' },
      {
        text: '登出',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('token');
          router.replace('/login' as any);
        }
      }
    ]);
  };

  const handleCopyCode = (code: string) => {
    Clipboard.setString(code);
    Alert.alert('已複製', `邀請碼 ${code} 已複製到剪貼簿`);
  };

  const closeModal = () => {
    setShowModal(false);
    setMode(null);
    setGroupName('');
    setInviteCode('');
    setSearchQuery('');
    setSuggestions([]);
    setSelectedLocation(null);
  };

  const handleSearchInput = (text: string) => {
    setSearchQuery(text);
    setSelectedLocation(null);
    setSuggestions([]);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    if (text.length < 2) return;
    searchTimeout.current = setTimeout(async () => {
      setSearching(true);
      try {
        const response = await api.get('/api/places/autocomplete', {
          params: { query: text }
        });
        setSuggestions(response.data);
      } catch (error) {
        console.error('搜尋失敗', error);
      } finally {
        setSearching(false);
      }
    }, 500);
  };

  const handleSelectSuggestion = async (suggestion: PlaceSuggestion) => {
    setSuggestions([]);
    setSearchQuery(suggestion.description);
    setSearching(true);
    try {
      const response = await api.get('/api/places/detail', {
        params: { place_id: suggestion.place_id }
      });
      setSelectedLocation(response.data);
    } catch (error) {
      Alert.alert('錯誤', '取得地點資訊失敗');
    } finally {
      setSearching(false);
    }
  };

  const handleUseCurrentLocation = async () => {
    setSearching(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('權限不足', '請開啟定位權限');
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      const response = await api.get('/api/places/reverse-geocode', {
        params: { latitude, longitude }
      });
      setSelectedLocation({
        name: response.data.name,
        address: response.data.address,
        latitude,
        longitude,
      });
      setSearchQuery(response.data.name);
      setSuggestions([]);
    } catch (error: any) {
      Alert.alert('失敗', '取得目前位置失敗');
    } finally {
      setSearching(false);
    }
  };

  const handleCreate = async () => {
    if (!groupName.trim()) {
      Alert.alert('提示', '請輸入群組名稱');
      return;
    }
    if (!selectedLocation) {
      Alert.alert('提示', '請選擇一個地點');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/api/groups', {
        name: groupName,
        location_name: selectedLocation.name,
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
      });
      closeModal();
      loadGroups();
    } catch (error) {
      Alert.alert('失敗', '建立群組時發生錯誤');
    } finally {
      setSubmitting(false);
    }
  };

  const handleJoin = async () => {
    if (!inviteCode.trim()) {
      Alert.alert('提示', '請輸入邀請碼');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/api/groups/join', { invite_code: inviteCode.toUpperCase() });
      closeModal();
      loadGroups();
    } catch (error: any) {
      const message = error.response?.data?.message || '加入群組時發生錯誤';
      Alert.alert('失敗', message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>飯友</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <LogOut size={18} color="#A89080" />
          <Text style={styles.logoutText}>登出</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.center} size="large" color="#C4A882" />
      ) : (
        <FlatList
          data={groups}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconCircle}>
                <UtensilsCrossed size={32} color="#C4A882" strokeWidth={1.5} />
              </View>
              <Text style={styles.emptyText}>還沒有群組</Text>
              <Text style={styles.emptySubText}>點右下角建立或加入群組</Text>
            </View>
          }
          renderItem={({ item }) => {
            const color = ACCENT_COLORS[item.id % ACCENT_COLORS.length];
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => router.push(`/group/${item.id}` as any)}
                onLongPress={() => {
                  Alert.alert(
                    '退出群組',
                    `確定要退出「${item.name}」嗎？\n（建立者退出將解散群組）`,
                    [
                      { text: '取消', style: 'cancel' },
                      {
                        text: '退出',
                        style: 'destructive',
                        onPress: async () => {
                          try {
                            await api.post(`/api/groups/${item.id}/leave`);
                            loadGroups();
                          } catch (error) {
                            Alert.alert('失敗', '退出群組時發生錯誤');
                          }
                        }
                      }
                    ]
                  );
                }}
                activeOpacity={0.7}
                delayLongPress={500}
              >
                <View style={[styles.cardAccent, { backgroundColor: color }]} />
                <View style={[styles.cardIcon, { backgroundColor: color }]}>
                  <Text style={styles.cardInitial}>{item.name.charAt(0)}</Text>
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.groupName}>{item.name}</Text>
                  {item.location_name && (
                    <View style={styles.locationRow}>
                      <MapPin size={11} color="#bbb" />
                      <Text style={styles.locationName} numberOfLines={1}>
                        {item.location_name}
                      </Text>
                    </View>
                  )}
                  <TouchableOpacity
                    style={[styles.codeBadge, { backgroundColor: color + '20' }]}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleCopyCode(item.invite_code);
                    }}
                  >
                    <Text style={[styles.codeText, { color }]}>{item.invite_code}</Text>
                    <Copy size={11} color={color} />
                  </TouchableOpacity>
                </View>
                <ChevronRight size={18} color="#ddd" />
              </TouchableOpacity>
            );
          }}
        />
      )}

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={() => setShowModal(true)}>
        <Plus size={28} color="#fff" strokeWidth={3} />
      </TouchableOpacity>

      <Modal
        isVisible={showModal}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        style={{ margin: 0, justifyContent: 'flex-end' }}
        onBackdropPress={closeModal}
        avoidKeyboard={true}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHandle} />

          {mode === null && (
            <>
              <Text style={styles.modalTitle}>你要做什麼？</Text>
              <TouchableOpacity
                style={styles.modalOptionButton}
                onPress={() => setMode('create')}
              >
                <Text style={styles.modalOptionText}>建立新群組</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalOptionButton, styles.modalOptionButtonSecondary]}
                onPress={() => setMode('join')}
              >
                <Text style={[styles.modalOptionText, styles.modalOptionTextSecondary]}>加入群組</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
                <Text style={styles.cancelText}>取消</Text>
              </TouchableOpacity>
            </>
          )}

          {mode === 'create' && (
            <>
              <Text style={styles.modalTitle}>建立新群組</Text>
              <TextInput
                style={[styles.input, { letterSpacing: 0 }]}
                placeholder="輸入群組名稱"
                placeholderTextColor="#A89080"
                value={groupName}
                onChangeText={setGroupName}
              />
              <View style={styles.searchInputContainer}>
                <TextInput
                  style={styles.searchInputWithButton}
                  placeholder="輸入地址或地標..."
                  placeholderTextColor="#A89080"
                  value={searchQuery}
                  onChangeText={handleSearchInput}
                />
                <TouchableOpacity
                  style={styles.locationIconButton}
                  onPress={handleUseCurrentLocation}
                  disabled={searching}
                >
                  {searching
                    ? <ActivityIndicator color="#C4A882" size="small" />
                    : <MapPin size={20} color="#C4A882" />
                  }
                </TouchableOpacity>
              </View>
              {selectedLocation && (
                <View style={styles.selectedLocationBox}>
                  <Text style={styles.selectedLocationName}>✓ {selectedLocation.name}</Text>
                  <Text style={styles.selectedLocationAddress}>{selectedLocation.address}</Text>
                </View>
              )}
              {suggestions.length > 0 && (
                <View style={styles.suggestionList}>
                  {suggestions.map(suggestion => (
                    <TouchableOpacity
                      key={suggestion.place_id}
                      style={styles.suggestionItem}
                      onPress={() => handleSelectSuggestion(suggestion)}
                    >
                      <Text style={styles.suggestionText}>{suggestion.description}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              <TouchableOpacity
                style={styles.modalOptionButton}
                onPress={handleCreate}
                disabled={submitting}
              >
                {submitting
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.modalOptionText}>建立</Text>
                }
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
                <Text style={styles.cancelText}>取消</Text>
              </TouchableOpacity>
            </>
          )}

          {mode === 'join' && (
            <>
              <Text style={styles.modalTitle}>加入群組</Text>
              <TextInput
                style={[styles.input, styles.inviteInput]}
                placeholder="輸入6位數邀請碼"
                placeholderTextColor="#A89080"
                value={inviteCode}
                onChangeText={setInviteCode}
                autoCapitalize="characters"
                maxLength={6}
              />
              <TouchableOpacity
                style={styles.modalOptionButton}
                onPress={handleJoin}
                disabled={submitting}
              >
                {submitting
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.modalOptionText}>加入</Text>
                }
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
                <Text style={styles.cancelText}>取消</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5EDE0' },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFAF5',
    borderBottomWidth: 1,
    borderBottomColor: '#EAD8C0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3D2B1A',
    letterSpacing: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  logoutText: { color: '#A89080', fontSize: 14 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EAD8C0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyText: { fontSize: 18, fontWeight: '700', color: '#3D2B1A', marginBottom: 8 },
  emptySubText: { fontSize: 14, color: '#A89080' },
  list: { padding: 20, paddingTop: 16, paddingBottom: 100 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFAF5',
    borderRadius: 20,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  cardAccent: {
    width: 5,
    alignSelf: 'stretch',
  },
  cardIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 14,
    marginRight: 12,
  },
  cardInitial: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
  },
  cardContent: { flex: 1, paddingVertical: 16 },
  groupName: { fontSize: 17, fontWeight: '700', color: '#3D2B1A', marginBottom: 5 },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  locationName: { fontSize: 12, color: '#bbb', flex: 1 },
  codeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 5,
  },
  codeText: { fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 40,
    backgroundColor: '#C4A882',
    width: 62,
    height: 62,
    borderRadius: 31,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  modalContent: {
    backgroundColor: '#FFFAF5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingTop: 12,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#EAD8C0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 20,
    textAlign: 'center',
    color: '#3D2B1A',
  },
  modalOptionButton: {
    backgroundColor: '#C4A882',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  modalOptionButtonSecondary: {
    backgroundColor: '#FFFAF5',
    borderWidth: 2,
    borderColor: '#C4A882',
    shadowOpacity: 0,
    elevation: 0,
  },
  modalOptionText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  modalOptionTextSecondary: { color: '#C4A882' },
  // input: {
  //   backgroundColor: '#F5EDE0',
  //   borderRadius: 12,
  //   padding: 15,
  //   marginBottom: 12,
  //   fontSize: 16,
  //   color: '#3D2B1A',
  //   borderWidth: 1,
  //   borderColor: '#EAD8C0',
  // },
  input: {
    backgroundColor: '#F5EDE0',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    fontSize: 16,
    color: '#3D2B1A',
    borderWidth: 1,
    borderColor: '#EAD8C0',
    fontWeight: '500',
  },

  inviteInput: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 8,
    textAlign: 'center',
  },
  selectedLocationBox: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F5EDE0',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#C4A882',
  },
  selectedLocationName: { fontSize: 14, fontWeight: '700', color: '#C4A882', marginBottom: 2 },
  selectedLocationAddress: { fontSize: 12, color: '#A89080' },
  suggestionList: {
    marginBottom: 12,
    backgroundColor: '#FFFAF5',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EAD8C0',
    overflow: 'hidden',
  },
  suggestionItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5EDE0',
  },
  suggestionText: { fontSize: 14, color: '#3D2B1A' },
  cancelButton: { alignItems: 'center', padding: 14 },
  cancelText: { color: '#A89080', fontSize: 15 },
  searchInputContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5EDE0',
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAD8C0',
  },
  // searchInputWithButton: {
  //   flex: 1,
  //   padding: 15,
  //   fontSize: 16,
  //   color: '#3D2B1A',
  // },
  searchInputWithButton: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#3D2B1A',
    fontWeight: '500',
  },

  locationIconButton: {
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});