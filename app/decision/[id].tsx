// import React, { useCallback, useRef, useState } from 'react';
// import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
// import {
//   StyleSheet, Text, View, FlatList, TouchableOpacity,
//   ActivityIndicator, Alert, Image
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { ChevronLeft, Star, CheckCircle2, Circle } from 'lucide-react-native';
// import api from '@/utils/api';

// interface Restaurant {
//   id: number;
//   name: string;
//   address: string;
//   rating: number;
//   google_place_id: string;
//   photo_url: string | null;
// }

// export default function DecisionScreen() {
//   const { id } = useLocalSearchParams();
//   const insets = useSafeAreaInsets();
//   const router = useRouter();
//   const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
//   const [selected, setSelected] = useState<Set<string>>(new Set());
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [waiting, setWaiting] = useState(false);
//   const [completedMembers, setCompletedMembers] = useState(0);
//   const [totalMembers, setTotalMembers] = useState(0);
//   const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

//   const loadDecision = async () => {
//     try {
//       const response = await api.get(`/api/decisions/${id}`);
//       const options = response.data.options || [];
//       setRestaurants(options);
//     } catch (error) {
//       Alert.alert('錯誤', '載入餐廳失敗');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       loadDecision();
//       return () => {
//         if (pollingRef.current) clearInterval(pollingRef.current);
//       };
//     }, [id])
//   );

//   const startPolling = () => {
//     pollingRef.current = setInterval(async () => {
//       try {
//         const response = await api.get(`/api/decisions/${id}/status`);

//         if (response.data.result === 'decided') {
//           if (pollingRef.current) clearInterval(pollingRef.current);
//           router.replace(`/decision/${id}/result` as any);
//         } else if (response.data.result === 'pk') {
//           if (pollingRef.current) clearInterval(pollingRef.current);
//           const pkOptions = response.data.pk_options;
//           const restaurantData: Record<string, any> = {};
//           pkOptions.forEach((placeId: string) => {
//             const found = restaurants.find((r) => r.google_place_id === placeId);
//             if (found) restaurantData[placeId] = found;
//           });
//           router.push({
//             pathname: `/decision/${id}/pk` as any,
//             params: {
//               options: JSON.stringify(pkOptions),
//               restaurantData: JSON.stringify(restaurantData),
//             }
//           });
//         } else {
//           setCompletedMembers(response.data.completed_members);
//           setTotalMembers(response.data.total_members);
//         }
//       } catch (error) {
//         console.error('輪詢失敗', error);
//       }
//     }, 3000);
//   };

//   const toggleSelect = (placeId: string) => {
//     setSelected(prev => {
//       const next = new Set(prev);
//       if (next.has(placeId)) {
//         next.delete(placeId);
//       } else {
//         next.add(placeId);
//       }
//       return next;
//     });
//   };

//   const handleSubmit = async () => {
//     if (selected.size < 1) {
//       Alert.alert('提示', '請至少選擇1家餐廳');
//       return;
//     }
//     setSubmitting(true);
//     try {
//       const response = await api.post(`/api/decisions/${id}/vote`, {
//         stage: 1,
//         selected: Array.from(selected),
//       });

//       if (response.data.result === 'decided') {
//         router.replace(`/decision/${id}/result` as any);
//       } else if (response.data.result === 'pk') {
//         const pkOptions = response.data.pk_options;
//         const restaurantData: Record<string, any> = {};
//         pkOptions.forEach((placeId: string) => {
//           const found = restaurants.find((r) => r.google_place_id === placeId);
//           if (found) restaurantData[placeId] = found;
//         });
//         router.push({
//           pathname: `/decision/${id}/pk` as any,
//           params: {
//             options: JSON.stringify(pkOptions),
//             restaurantData: JSON.stringify(restaurantData),
//           }
//         });
//       } else if (response.data.result === 'waiting') {
//         setWaiting(true);
//         setCompletedMembers(response.data.completed_members);
//         setTotalMembers(response.data.total_members);
//         startPolling();
//       }
//     } catch (error: any) {
//       Alert.alert('失敗', '送出失敗，請再試一次');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#FF6B35" />;

//   if (waiting) {
//     return (
//       <View style={[styles.container, styles.waitingContainer, { paddingTop: insets.top }]}>
//         <Text style={styles.waitingEmoji}>⏳</Text>
//         <Text style={styles.waitingTitle}>等待其他人完成海選</Text>
//         <Text style={styles.waitingStatus}>
//           已完成：{completedMembers} / {totalMembers} 人
//         </Text>
//         <ActivityIndicator color="#FF6B35" style={{ marginTop: 20 }} />
//         <Text style={styles.waitingHint}>完成後會自動進入PK賽</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={[styles.container, { paddingTop: insets.top }]}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
//           <ChevronLeft size={22} color="#FF6B35" />
//           <Text style={styles.backText}>返回</Text>
//         </TouchableOpacity>
//         <View style={styles.titleRow}>
//           <Text style={styles.title}>選你有興趣的</Text>
//           <Text style={styles.subtitle}>已選 {selected.size} 家</Text>
//         </View>
//       </View>

//       <FlatList
//         data={restaurants}
//         keyExtractor={(item) => item.google_place_id}
//         contentContainerStyle={styles.list}
//         renderItem={({ item }) => {
//           const isSelected = selected.has(item.google_place_id);
//           return (
//             <TouchableOpacity
//               style={[styles.card, isSelected && styles.cardSelected]}
//               onPress={() => toggleSelect(item.google_place_id)}
//               activeOpacity={0.8}
//             >
//               {/* 縮圖 */}
//               {item.photo_url ? (
//                 <Image
//                   source={{ uri: item.photo_url }}
//                   style={styles.thumbnail}
//                   resizeMode="cover"
//                 />
//               ) : (
//                 <View style={styles.thumbnailPlaceholder}>
//                   <Text style={styles.thumbnailEmoji}>🍽</Text>
//                 </View>
//               )}

//               {/* 資訊 */}
//               <View style={styles.cardInfo}>
//                 <Text style={styles.restaurantName} numberOfLines={1}>
//                   {item.name}
//                 </Text>
//                 <View style={styles.metaRow}>
//                   <Star size={13} color="#FFD166" fill="#FFD166" />
//                   <Text style={styles.ratingText}>{item.rating || '—'}</Text>
//                   <Text style={styles.addressText} numberOfLines={1}>
//                     · {item.address}
//                   </Text>
//                 </View>
//               </View>

//               {/* 勾選圖示 */}
//               <View style={styles.checkIcon}>
//                 {isSelected ? (
//                   <CheckCircle2 size={26} color="#FF6B35" fill="rgba(255,107,53,0.1)" />
//                 ) : (
//                   <Circle size={26} color="#E0E0E0" />
//                 )}
//               </View>
//             </TouchableOpacity>
//           );
//         }}
//       />

//       {/* 底部按鈕 */}
//       <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
//         <TouchableOpacity
//           style={[styles.submitButton, selected.size < 1 && styles.submitButtonDisabled]}
//           onPress={handleSubmit}
//           disabled={submitting || selected.size < 1}
//         >
//           {submitting
//             ? <ActivityIndicator color="#fff" />
//             : <Text style={[styles.submitButtonText, selected.size < 1 && styles.submitButtonTextDisabled]}>
//                 確認送出海選（{selected.size} 家）
//               </Text>
//           }
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#FFF9F6' },
//   waitingContainer: { justifyContent: 'center', alignItems: 'center', padding: 30 },
//   waitingEmoji: { fontSize: 80, marginBottom: 20 },
//   waitingTitle: { fontSize: 24, fontWeight: '800', marginBottom: 12, color: '#1A1A1A' },
//   waitingStatus: { fontSize: 18, color: '#666', marginBottom: 8 },
//   waitingHint: { fontSize: 14, color: '#999', marginTop: 16 },
//   header: {
//     paddingHorizontal: 16,
//     paddingTop: 8,
//     paddingBottom: 16,
//     backgroundColor: '#FFF9F6',
//   },
//   backBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   backText: { fontSize: 16, color: '#FF6B35' },
//   titleRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-end',
//     gap: 10,
//   },
//   title: { fontSize: 28, fontWeight: '800', color: '#1A1A1A' },
//   subtitle: { fontSize: 14, color: '#999', marginBottom: 4, fontWeight: '600' },
//   list: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 100 },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//     borderWidth: 2,
//     borderColor: 'transparent',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     elevation: 2,
//   },
//   cardSelected: {
//     borderColor: '#FF6B35',
//     backgroundColor: '#FFFBF9',
//   },
//   thumbnail: {
//     width: 70,
//     height: 70,
//     borderRadius: 12,
//   },
//   thumbnailPlaceholder: {
//     width: 70,
//     height: 70,
//     borderRadius: 12,
//     backgroundColor: '#F5F0EC',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   thumbnailEmoji: { fontSize: 28 },
//   cardInfo: {
//     flex: 1,
//     marginLeft: 14,
//     justifyContent: 'center',
//   },
//   restaurantName: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#1A1A1A',
//     marginBottom: 6,
//   },
//   metaRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   ratingText: {
//     fontSize: 13,
//     fontWeight: '700',
//     color: '#4A4A4A',
//   },
//   addressText: {
//     fontSize: 12,
//     color: '#999',
//     flex: 1,
//   },
//   checkIcon: { marginLeft: 10 },
//   footer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     padding: 16,
//     backgroundColor: 'rgba(255, 249, 246, 0.95)',
//   },
//   submitButton: {
//     backgroundColor: '#FF6B35',
//     height: 56,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#FF6B35',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//     elevation: 4,
//   },
//   submitButtonDisabled: {
//     backgroundColor: '#E0E0E0',
//     shadowOpacity: 0,
//     elevation: 0,
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 17,
//     fontWeight: '700',
//   },
//   submitButtonTextDisabled: {
//     color: '#aaa',
//   },
// });

import React, { useCallback, useRef, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import {
  StyleSheet, Text, View, FlatList, TouchableOpacity,
  ActivityIndicator, Alert, Image
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Star, CheckCircle2, Circle, UtensilsCrossed } from 'lucide-react-native';
import api from '@/utils/api';

interface Restaurant {
  id: number;
  name: string;
  address: string;
  rating: number;
  google_place_id: string;
  photo_url: string | null;
}

export default function DecisionScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [completedMembers, setCompletedMembers] = useState(0);
  const [totalMembers, setTotalMembers] = useState(0);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadDecision = async () => {
    try {
      const response = await api.get(`/api/decisions/${id}`);
      const options = response.data.options || [];
      setRestaurants(options);
    } catch (error) {
      Alert.alert('錯誤', '載入餐廳失敗');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadDecision();
      return () => {
        if (pollingRef.current) clearInterval(pollingRef.current);
      };
    }, [id])
  );

  const startPolling = () => {
    pollingRef.current = setInterval(async () => {
      try {
        const response = await api.get(`/api/decisions/${id}/status`);
        if (response.data.result === 'decided') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          router.replace(`/decision/${id}/result` as any);
        } else if (response.data.result === 'pk') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          const pkOptions = response.data.pk_options;
          const restaurantData: Record<string, any> = {};
          pkOptions.forEach((placeId: string) => {
            const found = restaurants.find((r) => r.google_place_id === placeId);
            if (found) restaurantData[placeId] = found;
          });
          router.push({
            pathname: `/decision/${id}/pk` as any,
            params: {
              options: JSON.stringify(pkOptions),
              restaurantData: JSON.stringify(restaurantData),
            }
          });
        } else {
          setCompletedMembers(response.data.completed_members);
          setTotalMembers(response.data.total_members);
        }
      } catch (error) {
        console.error('輪詢失敗', error);
      }
    }, 3000);
  };

  const toggleSelect = (placeId: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(placeId)) {
        next.delete(placeId);
      } else {
        next.add(placeId);
      }
      return next;
    });
  };

  const handleSubmit = async () => {
    if (selected.size < 1) {
      Alert.alert('提示', '請至少選擇1家餐廳');
      return;
    }
    setSubmitting(true);
    try {
      const response = await api.post(`/api/decisions/${id}/vote`, {
        stage: 1,
        selected: Array.from(selected),
      });
      if (response.data.result === 'decided') {
        router.replace(`/decision/${id}/result` as any);
      } else if (response.data.result === 'pk') {
        const pkOptions = response.data.pk_options;
        const restaurantData: Record<string, any> = {};
        pkOptions.forEach((placeId: string) => {
          const found = restaurants.find((r) => r.google_place_id === placeId);
          if (found) restaurantData[placeId] = found;
        });
        router.push({
          pathname: `/decision/${id}/pk` as any,
          params: {
            options: JSON.stringify(pkOptions),
            restaurantData: JSON.stringify(restaurantData),
          }
        });
      } else if (response.data.result === 'waiting') {
        setWaiting(true);
        setCompletedMembers(response.data.completed_members);
        setTotalMembers(response.data.total_members);
        startPolling();
      }
    } catch (error: any) {
      Alert.alert('失敗', '送出失敗，請再試一次');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <ActivityIndicator style={{ flex: 1, backgroundColor: '#F5EDE0' }} size="large" color="#C4A882" />
  );

  if (waiting) {
    const progress = totalMembers > 0 ? completedMembers / totalMembers : 0;
    return (
      <View style={[styles.container, styles.waitingContainer, { paddingTop: insets.top }]}>
        <View style={styles.waitingCircleOuter}>
          <View style={styles.waitingCircleInner}>
            <ActivityIndicator color="#C4A882" size="large" />
          </View>
        </View>
        <Text style={styles.waitingTitle}>等待其他人完成海選</Text>
        <Text style={styles.waitingStatus}>
          已完成 {completedMembers} / {totalMembers} 人
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
        </View>
        <Text style={styles.waitingHint}>完成後會自動進入PK賽</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ChevronLeft size={22} color="#C4A882" />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <View style={styles.titleRow}>
          <Text style={styles.title}>選你有興趣的</Text>
          <Text style={styles.subtitle}>已選 {selected.size} 家</Text>
        </View>
      </View>

      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.google_place_id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isSelected = selected.has(item.google_place_id);
          return (
            <TouchableOpacity
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => toggleSelect(item.google_place_id)}
              activeOpacity={0.8}
            >
              {item.photo_url ? (
                <Image
                  source={{ uri: item.photo_url }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.thumbnailPlaceholder}>
                  <UtensilsCrossed size={24} color="#C4A882" strokeWidth={1.5} />
                </View>
              )}

              <View style={styles.cardInfo}>
                <Text style={styles.restaurantName} numberOfLines={1}>
                  {item.name}
                </Text>
                <View style={styles.metaRow}>
                  <Star size={13} color="#FFD166" fill="#FFD166" />
                  <Text style={styles.ratingText}>{item.rating || '—'}</Text>
                  <Text style={styles.addressText} numberOfLines={1}>
                    · {item.address}
                  </Text>
                </View>
              </View>

              <View style={styles.checkIcon}>
                {isSelected ? (
                  <CheckCircle2 size={26} color="#C4A882" fill="rgba(196,168,130,0.15)" />
                ) : (
                  <Circle size={26} color="#D4C4B0" />
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity
          style={[styles.submitButton, selected.size < 1 && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={submitting || selected.size < 1}
        >
          {submitting
            ? <ActivityIndicator color="#fff" />
            : <Text style={[styles.submitButtonText, selected.size < 1 && styles.submitButtonTextDisabled]}>
                確認送出海選（{selected.size} 家）
              </Text>
          }
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5EDE0' },
  waitingContainer: { justifyContent: 'center', alignItems: 'center', padding: 30 },
  waitingCircleOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(196, 168, 130, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 36,
  },
  waitingCircleInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(196, 168, 130, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  waitingTitle: { fontSize: 24, fontWeight: '800', marginBottom: 12, color: '#3D2B1A' },
  waitingStatus: { fontSize: 17, color: '#C4A882', fontWeight: '700', marginBottom: 24 },
  progressTrack: {
    width: '80%',
    height: 6,
    backgroundColor: '#EAD8C0',
    borderRadius: 3,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#C4A882',
    borderRadius: 3,
  },
  waitingHint: { fontSize: 14, color: '#A89080' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#F5EDE0',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backText: { fontSize: 16, color: '#C4A882' },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  title: { fontSize: 28, fontWeight: '800', color: '#3D2B1A' },
  subtitle: { fontSize: 14, color: '#A89080', marginBottom: 4, fontWeight: '600' },
  list: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 100 },
  card: {
    backgroundColor: '#FFFAF5',
    borderRadius: 20,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardSelected: {
    borderColor: '#C4A882',
    backgroundColor: '#FFF8F0',
  },
  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },
  thumbnailPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: '#EAD8C0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3D2B1A',
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A6A5A',
  },
  addressText: {
    fontSize: 12,
    color: '#A89080',
    flex: 1,
  },
  checkIcon: { marginLeft: 10 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(245, 237, 224, 0.95)',
  },
  submitButton: {
    backgroundColor: '#C4A882',
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  submitButtonDisabled: {
    backgroundColor: '#D4C4B0',
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  submitButtonTextDisabled: {
    color: '#fff',
    opacity: 0.6,
  },
});