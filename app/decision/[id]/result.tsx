import React, { useCallback, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import {
  StyleSheet, Text, View, TouchableOpacity,
  ActivityIndicator, Alert, Linking, Image,
  ScrollView, Dimensions
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, Star, Navigation, Home, UtensilsCrossed } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import api from '@/utils/api';

const { width } = Dimensions.get('window');

interface DecisionOption {
  id: number;
  name: string;
  address: string;
  rating: number;
  google_place_id: string;
  photo_url: string | null;
}

interface Decision {
  id: number;
  final_restaurant_id: string;
  options: DecisionOption[];
}

export default function ResultScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [decision, setDecision] = useState<Decision | null>(null);
  const [loading, setLoading] = useState(true);

  const cardY = useSharedValue(60);
  const cardOpacity = useSharedValue(0);

  const animatedCard = useAnimatedStyle(() => ({
    transform: [{ translateY: cardY.value }],
    opacity: cardOpacity.value,
  }));

  const triggerAnimation = () => {
    cardY.value = withSpring(0, { damping: 16, stiffness: 120 });
    cardOpacity.value = withTiming(1, { duration: 400 });
  };

  const loadResult = async () => {
    try {
      const response = await api.get(`/api/decisions/${id}`);
      setDecision(response.data);
      setTimeout(triggerAnimation, 100);
    } catch (error) {
      Alert.alert('錯誤', '載入結果失敗');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadResult();
    }, [id])
  );

  const handleNavigate = (name: string, address: string) => {
    const query = encodeURIComponent(`${name} ${address}`);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    Linking.openURL(url);
  };

  if (loading) return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#C4A882" />
    </View>
  );

  const winner = decision?.options?.find(
    (o) => o.google_place_id === decision.final_restaurant_id
  );

  if (!winner) return (
    <View style={styles.loadingContainer}>
      <Text style={{ color: '#A89080' }}>找不到結果</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Hero 大圖 */}
        <View style={styles.heroSection}>
          {winner.photo_url ? (
            <Image
              source={{ uri: winner.photo_url }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.heroPlaceholder}>
              <UtensilsCrossed size={64} color="#C4A882" strokeWidth={1.2} />
            </View>
          )}
          <View style={styles.heroOverlay} />
          <View style={styles.winnerBadge}>
            <Text style={styles.winnerBadgeText}>今天的選擇</Text>
          </View>
        </View>

        {/* 資訊卡片 */}
        <Animated.View style={[styles.infoCard, animatedCard]}>
          <Text style={styles.congratText}>今天就吃這個！</Text>
          <Text style={styles.restaurantName}>{winner.name}</Text>

          <View style={styles.ratingRow}>
            <Star size={16} color="#FFD166" fill="#FFD166" />
            <Text style={styles.ratingText}>{winner.rating || '無評分'}</Text>
          </View>

          <View style={styles.addressRow}>
            <MapPin size={16} color="#C4A882" />
            <Text style={styles.addressText}>{winner.address}</Text>
          </View>
        </Animated.View>

        {/* 按鈕區 */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleNavigate(winner.name, winner.address)}
          >
            <LinearGradient
              colors={['#C4A882', '#B89468']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.mainBtn}
            >
              <Navigation size={22} color="#fff" />
              <Text style={styles.mainBtnText}>用 Google Maps 導航</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => router.replace('/(tabs)')}
          >
            <Home size={22} color="#C4A882" />
            <Text style={styles.secondaryBtnText}>回首頁</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5EDE0' },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5EDE0',
  },
  heroSection: {
    height: 320,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  heroPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#EAD8C0',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  winnerBadge: {
    position: 'absolute',
    bottom: -18,
    alignSelf: 'center',
    backgroundColor: '#C4A882',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 30,
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  winnerBadgeText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#fff',
  },
  infoCard: {
    marginTop: 40,
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  congratText: {
    fontSize: 13,
    color: '#C4A882',
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 10,
  },
  restaurantName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#3D2B1A',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 34,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7A6A5A',
  },
  addressRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFAF5',
    padding: 16,
    borderRadius: 16,
    alignItems: 'flex-start',
    width: '100%',
    gap: 8,
  },
  addressText: {
    flex: 1,
    fontSize: 14,
    color: '#7A6A5A',
    lineHeight: 20,
  },
  actionSection: {
    padding: 28,
    gap: 14,
    marginTop: 16,
    marginBottom: 20,
  },
  mainBtn: {
    flexDirection: 'row',
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  mainBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: '#FFFAF5',
    borderWidth: 2,
    borderColor: '#C4A882',
    flexDirection: 'row',
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  secondaryBtnText: {
    color: '#C4A882',
    fontSize: 17,
    fontWeight: '700',
  },
});