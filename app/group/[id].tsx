import React, { useCallback, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import {
  StyleSheet, Text, View, TouchableOpacity,
  ActivityIndicator, Alert, ScrollView, Clipboard
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, Copy, Info } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import api from '@/utils/api';

interface Group {
  id: number;
  name: string;
  invite_code: string;
  location_name: string;
}

interface CurrentDecision {
  id: number;
  status: number;
  ready_members: number;
  total_members: number;
  all_ready: boolean;
}

const RADIUS_OPTIONS = [
  { label: '500m', value: 500 },
  { label: '1km', value: 1000 },
  { label: '2km', value: 2000 },
  { label: '5km', value: 5000 },
];

const CUISINE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '中式', value: '中式' },
  { label: '日式', value: '日式' },
  { label: '韓式', value: '韓式' },
  { label: '西式', value: '西式' },
  { label: '泰式', value: '泰式' },
  { label: '火鍋', value: '火鍋' },
  { label: '燒烤', value: '燒烤' },
];

const RATING_OPTIONS = [
  { label: '不限', value: 0 },
  { label: '3星以上', value: 3 },
  { label: '4星以上', value: 4 },
  { label: '4.5星以上', value: 4.5 },
];

const accentColor = '#C4A882';

export default function GroupDetailScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [group, setGroup] = useState<Group | null>(null);
  const [currentDecision, setCurrentDecision] = useState<CurrentDecision | null>(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [readying, setReadying] = useState(false);

  const [radius, setRadius] = useState(1000);
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [openNow, setOpenNow] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const loadGroup = async () => {
    try {
      const [groupRes, decisionRes] = await Promise.all([
        api.get('/api/groups'),
        api.get(`/api/groups/${id}/current-decision`),
      ]);
      const found = groupRes.data.find((g: Group) => g.id === Number(id));
      setGroup(found || null);
      setCurrentDecision(decisionRes.data.decision ? {
        ...decisionRes.data.decision,
        ready_members: decisionRes.data.ready_members ?? 0,
        total_members: decisionRes.data.total_members,
        all_ready: decisionRes.data.all_ready ?? false,
      } : null);
    } catch (error) {
      Alert.alert('錯誤', '載入群組失敗');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadGroup();
    }, [id])
  );

  const handleCopyCode = () => {
    if (group) {
      Clipboard.setString(group.invite_code);
      Alert.alert('已複製', `邀請碼 ${group.invite_code} 已複製到剪貼簿`);
    }
  };

  const toggleCuisine = (value: string) => {
    if (value === '') {
      setCuisines([]);
      return;
    }
    setCuisines(prev =>
      prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
    );
  };

  const handleLeave = () => {
    Alert.alert(
      '退出群組',
      '確定要退出這個群組嗎？\n（建立者退出將解散群組）',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '退出',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.post(`/api/groups/${id}/leave`);
              router.replace('/(tabs)');
            } catch (error) {
              Alert.alert('失敗', '退出群組時發生錯誤');
            }
          }
        }
      ]
    );
  };

  const handleStartDecision = async () => {
    setStarting(true);
    try {
      const response = await api.post('/api/decisions', { group_id: id });
      const decisionId = response.data.data.id;
      await handleReady(decisionId);
    } catch (error: any) {
      if (error.response?.status === 400 && error.response?.data?.decision_id) {
        await handleReady(error.response.data.decision_id);
      } else {
        Alert.alert('失敗', '發起決策時發生錯誤');
      }
    } finally {
      setStarting(false);
    }
  };

  const handleReady = async (decisionId: number | string) => {
    setReadying(true);
    try {
      const response = await api.post(`/api/decisions/${decisionId}/ready`, {
        radius,
        keyword: cuisines.length > 0 ? cuisines : undefined,
        open_now: openNow,
        min_rating: minRating || undefined,
      });

      if (response.data.result === 'all_ready') {
        router.push(`/decision/${decisionId}` as any);
      } else {
        router.push({
          pathname: `/decision/${decisionId}/waiting` as any,
          params: {
            ready_members: response.data.ready_members,
            total_members: response.data.total_members,
            group_id: id,
          }
        });
      }
    } catch (error) {
      Alert.alert('失敗', '準備時發生錯誤');
    } finally {
      setReadying(false);
    }
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color={accentColor} />;
  if (!group) return (
    <View style={styles.center}><Text>找不到群組</Text></View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ChevronLeft size={22} color={accentColor} />
          <Text style={[styles.backText, { color: accentColor }]}>返回</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleLeave}>
          <Text style={styles.leaveText}>退出</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 群組名稱區 */}
        <View style={styles.titleRow}>
          <View style={[styles.colorDot, { backgroundColor: accentColor }]} />
          <Text style={styles.groupName}>{group.name}</Text>
        </View>

        {/* 資訊卡片 */}
        <View style={styles.infoCard}>
          {group.location_name && (
            <>
              <View style={styles.labelRow}>
                <MapPin size={14} color={accentColor} />
                <Text style={[styles.infoLabel, { color: accentColor }]}>搜尋地點</Text>
              </View>
              <Text style={styles.addressText}>{group.location_name}</Text>
              <View style={styles.divider} />
            </>
          )}
          <View style={styles.codeBox}>
            <Text style={styles.codeLabel}>邀請碼</Text>
            <View style={styles.codeRow}>
              <Text style={styles.codeValue}>{group.invite_code}</Text>
              <TouchableOpacity
                onPress={handleCopyCode}
                style={[styles.copyBtn, { backgroundColor: accentColor + '20' }]}
              >
                <Copy size={16} color={accentColor} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 篩選條件標題 */}
        <View style={styles.filterHeader}>
          <Text style={styles.filterTitle}>篩選條件</Text>
          <View style={styles.hintRow}>
            <Info size={12} color="#A89080" />
            <Text style={styles.filterHint}>每個人可以設定自己的篩選條件</Text>
          </View>
        </View>

        {/* 搜尋範圍 */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>搜尋範圍</Text>
          <View style={styles.tagGrid}>
            {RADIUS_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[styles.tag, radius === option.value && { backgroundColor: accentColor, borderColor: accentColor }]}
                onPress={() => setRadius(option.value)}
              >
                <Text style={[styles.tagText, radius === option.value && styles.tagTextActive]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 料理類型 */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            料理類型{cuisines.length > 0 ? `（已選 ${cuisines.length} 種）` : ''}
          </Text>
          <View style={styles.tagGrid}>
            {CUISINE_OPTIONS.map(option => {
              const isSelected = option.value === ''
                ? cuisines.length === 0
                : cuisines.includes(option.value);
              return (
                <TouchableOpacity
                  key={option.value}
                  style={[styles.tag, isSelected && { backgroundColor: accentColor, borderColor: accentColor }]}
                  onPress={() => toggleCuisine(option.value)}
                >
                  <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 最低評分 */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>最低評分</Text>
          <View style={styles.tagGrid}>
            {RATING_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[styles.tag, minRating === option.value && { backgroundColor: accentColor, borderColor: accentColor }]}
                onPress={() => setMinRating(option.value)}
              >
                <Text style={[styles.tagText, minRating === option.value && styles.tagTextActive]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 只看營業中 */}
        <TouchableOpacity
          style={[styles.toggleButton, openNow && { borderColor: accentColor, backgroundColor: accentColor + '10' }]}
          onPress={() => setOpenNow(!openNow)}
        >
          <Text style={[styles.toggleText, openNow && { color: accentColor, fontWeight: '700' }]}>
            {openNow ? '✓ 只看現在營業中' : '只看現在營業中'}
          </Text>
        </TouchableOpacity>

        {/* 準備好了按鈕 */}
        <TouchableOpacity
          onPress={handleStartDecision}
          disabled={starting || readying}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#C4A882', '#B89468']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.startButton}
          >
            {(starting || readying)
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.startButtonText}>準備好了！</Text>
            }
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5EDE0' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F5EDE0',
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  backText: { fontSize: 16 },
  leaveText: { fontSize: 16, color: '#C4877A' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    marginTop: 4,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  groupName: {
    fontSize: 30,
    fontWeight: '800',
    color: '#3D2B1A',
  },
  infoCard: {
    backgroundColor: '#FFFAF5',
    borderRadius: 24,
    padding: 20,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  infoLabel: { fontSize: 12, fontWeight: '600' },
  addressText: { fontSize: 14, color: '#7A6A5A', lineHeight: 20, marginBottom: 4 },
  divider: { height: 1, backgroundColor: '#EAD8C0', marginVertical: 16 },
  codeBox: { alignItems: 'center' },
  codeLabel: { fontSize: 12, color: '#A89080', marginBottom: 6 },
  codeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  codeValue: { fontSize: 26, fontWeight: '800', color: '#3D2B1A', letterSpacing: 3 },
  copyBtn: { padding: 8, borderRadius: 10 },
  filterHeader: { marginBottom: 16 },
  filterTitle: { fontSize: 20, fontWeight: '700', color: '#3D2B1A', marginBottom: 4 },
  hintRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  filterHint: { fontSize: 12, color: '#A89080' },
  sectionCard: {
    backgroundColor: '#FFFAF5',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#7A6A5A', marginBottom: 12 },
  tagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#F5EDE0',
    borderWidth: 1,
    borderColor: '#EAD8C0',
  },
  tagText: { fontSize: 13, color: '#7A6A5A', fontWeight: '500' },
  tagTextActive: { color: '#fff', fontWeight: '700' },
  toggleButton: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAD8C0',
    alignItems: 'center',
    backgroundColor: '#FFFAF5',
    marginBottom: 24,
    marginTop: 4,
  },
  toggleText: { fontSize: 14, color: '#7A6A5A', fontWeight: '600' },
  startButton: {
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  startButtonText: { color: '#fff', fontSize: 18, fontWeight: '700', letterSpacing: 0.5 },
});