import React, { useState, useRef, useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  StyleSheet, Text, View, TouchableOpacity,
  ActivityIndicator, Alert, Dimensions, Image
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Star, MapPin, UtensilsCrossed } from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import api from '@/utils/api';

const { width } = Dimensions.get('window');

interface PKOption {
  google_place_id: string;
  name: string;
  address: string;
  rating: number;
  photo_url: string | null;
}

export default function PKScreen() {
  const { id, options: optionsParam, restaurantData: restaurantDataParam } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [myFinalChoice, setMyFinalChoice] = useState<string | null>(null);
  const [pkRound, setPkRound] = useState(1);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const initialOptions: string[] = JSON.parse(optionsParam as string || '[]');
  const [restaurantMap] = useState<Record<string, PKOption>>(
    JSON.parse(restaurantDataParam as string || '{}')
  );

  const [currentPair, setCurrentPair] = useState<[string, string]>([initialOptions[0], initialOptions[1]]);
  const [remaining, setRemaining] = useState<string[]>(initialOptions.slice(2));
  const [winners, setWinners] = useState<string[]>([]);

  const leftCardX = useSharedValue(-400);
  const rightCardX = useSharedValue(400);
  const leftCardOpacity = useSharedValue(0);
  const rightCardOpacity = useSharedValue(0);

  const animatedLeftCard = useAnimatedStyle(() => ({
    transform: [
      { translateX: leftCardX.value },
      { rotate: '-2deg' },
    ],
    opacity: leftCardOpacity.value,
  }));

  const animatedRightCard = useAnimatedStyle(() => ({
    transform: [
      { translateX: rightCardX.value },
      { rotate: '2deg' },
    ],
    opacity: rightCardOpacity.value,
  }));

  const triggerEnterAnimation = () => {
    leftCardX.value = -400;
    rightCardX.value = 400;
    leftCardOpacity.value = 0;
    rightCardOpacity.value = 0;

    leftCardX.value = withSpring(0, { damping: 14, stiffness: 120 });
    leftCardOpacity.value = withTiming(1, { duration: 300 });

    setTimeout(() => {
      rightCardX.value = withSpring(0, { damping: 14, stiffness: 120 });
      rightCardOpacity.value = withTiming(1, { duration: 300 });
    }, 80);
  };

  useEffect(() => {
    triggerEnterAnimation();
  }, [currentPair]);

  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  const resetRound = (nextOptions: string[], nextRound: number) => {
    setMyFinalChoice(null);
    setWaiting(false);
    setPkRound(nextRound);
    setCurrentPair([nextOptions[0], nextOptions[1]]);
    setRemaining(nextOptions.slice(2));
    setWinners([]);
  };

  const handlePick = (chosenPlaceId: string) => {
    const nextWinners = [...winners, chosenPlaceId];
    const nextRemaining = [...remaining];

    if (nextRemaining.length >= 2) {
      const nextA = nextRemaining.shift()!;
      const nextB = nextRemaining.shift()!;
      setCurrentPair([nextA, nextB]);
      setRemaining(nextRemaining);
      setWinners(nextWinners);
    } else if (nextRemaining.length === 1) {
      const lastOne = nextRemaining[0];
      const allWinners = [...nextWinners, lastOne];
      setRemaining([]);
      startNextRound(allWinners);
    } else {
      startNextRound(nextWinners);
    }
  };

  const startNextRound = (roundWinners: string[]) => {
    if (roundWinners.length === 1) {
      submitFinalChoice(roundWinners[0]);
    } else {
      setCurrentPair([roundWinners[0], roundWinners[1]]);
      setRemaining(roundWinners.slice(2));
      setWinners([]);
    }
  };

  const submitFinalChoice = async (chosenPlaceId: string) => {
    setMyFinalChoice(chosenPlaceId);
    setSubmitting(true);

    try {
      const response = await api.post(`/api/decisions/${id}/pk-submit`, {
        chosen: chosenPlaceId,
        pk_round: pkRound,
      });

      if (response.data.result === 'decided') {
        router.replace(`/decision/${id}/result` as any);
      } else if (response.data.result === 'next_round') {
        resetRound(response.data.next_options, response.data.pk_round);
      } else {
        setWaiting(true);
        startPolling(pkRound);
      }
    } catch (error: any) {
      Alert.alert('失敗', '送出失敗，請再試一次');
      setMyFinalChoice(null);
    } finally {
      setSubmitting(false);
    }
  };

  const startPolling = (currentPkRound: number) => {
    if (pollingRef.current) clearInterval(pollingRef.current);
    pollingRef.current = setInterval(async () => {
      try {
        const response = await api.get(`/api/decisions/${id}/status`, {
          params: { pk_round: currentPkRound }
        });

        if (response.data.result === 'decided') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          router.replace(`/decision/${id}/result` as any);
        } else if (response.data.result === 'next_round') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          resetRound(response.data.next_options, response.data.pk_round);
        }
      } catch (error) {
        console.error('輪詢失敗', error);
      }
    }, 3000);
  };

  if (submitting) {
    return (
      <View style={[styles.container, styles.centerContainer, { paddingTop: insets.top }]}>
        <View style={styles.waitingCircleOuter}>
          <View style={styles.waitingCircleInner}>
            <ActivityIndicator size="large" color="#C4A882" />
          </View>
        </View>
        <Text style={styles.waitingTitle}>送出中</Text>
        <Text style={styles.waitingHint}>請稍候...</Text>
      </View>
    );
  }

  if (waiting) {
    return (
      <View style={[styles.container, styles.centerContainer, { paddingTop: insets.top }]}>
        <View style={styles.waitingCircleOuter}>
          <View style={styles.waitingCircleInner}>
            <ActivityIndicator color="#C4A882" size="large" />
          </View>
        </View>
        <Text style={styles.waitingTitle}>等待對方選擇</Text>
        <Text style={styles.waitingSubtitle}>
          你選了「{restaurantMap[myFinalChoice!]?.name || myFinalChoice}」
        </Text>
        <Text style={styles.waitingHint}>對方選完後自動繼續</Text>
      </View>
    );
  }

  const optionA = restaurantMap[currentPair[0]];
  const optionB = restaurantMap[currentPair[1]];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PK 賽</Text>
        <Text style={styles.subHeader}>選一個你更想吃的</Text>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>第 {pkRound} 輪</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {winners.length}/{winners.length + remaining.length + 2} 家已比
            </Text>
          </View>
        </View>
      </View>

      {/* 對決區域 */}
      <View style={styles.battleArea}>
        {/* 左邊卡片 */}
        <Animated.View style={[styles.card, animatedLeftCard]}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.cardInner}
            onPress={() => handlePick(currentPair[0])}
          >
            <View style={styles.imagePlaceholder}>
              {optionA?.photo_url ? (
                <Image
                  source={{ uri: optionA.photo_url }}
                  style={styles.restaurantImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.imageGradientLeft}>
                  <UtensilsCrossed size={40} color="#C4A882" strokeWidth={1.5} />
                </View>
              )}
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.restaurantName} numberOfLines={2}>
                {optionA?.name || currentPair[0]}
              </Text>
              <View style={styles.infoRow}>
                <Star size={13} color="#FFD166" fill="#FFD166" />
                <Text style={styles.ratingText}>{optionA?.rating || '—'}</Text>
              </View>
              <View style={styles.infoRow}>
                <MapPin size={11} color="#A89080" />
                <Text style={styles.addressText} numberOfLines={2}>
                  {optionA?.address || ''}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* VS */}
        <View style={styles.vsContainer}>
          <View style={styles.vsCircle}>
            <Text style={styles.vsText}>VS</Text>
          </View>
        </View>

        {/* 右邊卡片 */}
        <Animated.View style={[styles.card, animatedRightCard]}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.cardInner}
            onPress={() => handlePick(currentPair[1])}
          >
            <View style={styles.imagePlaceholder}>
              {optionB?.photo_url ? (
                <Image
                  source={{ uri: optionB.photo_url }}
                  style={styles.restaurantImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.imageGradientRight}>
                  <UtensilsCrossed size={40} color="#A89AAE" strokeWidth={1.5} />
                </View>
              )}
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.restaurantName} numberOfLines={2}>
                {optionB?.name || currentPair[1]}
              </Text>
              <View style={styles.infoRow}>
                <Star size={13} color="#FFD166" fill="#FFD166" />
                <Text style={styles.ratingText}>{optionB?.rating || '—'}</Text>
              </View>
              <View style={styles.infoRow}>
                <MapPin size={11} color="#A89080" />
                <Text style={styles.addressText} numberOfLines={2}>
                  {optionB?.address || ''}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EDE0',
  },
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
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
  waitingTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3D2B1A',
    marginBottom: 12,
  },
  waitingSubtitle: {
    fontSize: 16,
    color: '#C4A882',
    fontWeight: '600',
    marginBottom: 8,
  },
  waitingHint: { fontSize: 14, color: '#A89080', marginTop: 8 },
  header: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EAD8C0',
    backgroundColor: '#F5EDE0',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#3D2B1A',
    letterSpacing: 1,
    marginBottom: 4,
  },
  subHeader: {
    fontSize: 14,
    color: '#A89080',
    marginBottom: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    backgroundColor: 'rgba(196, 168, 130, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    color: '#C4A882',
    fontSize: 12,
    fontWeight: '600',
  },
  battleArea: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
    backgroundColor: '#F5EDE0',
    overflow: 'hidden',
  },
  card: {
    width: (width - 60) / 2,
    height: 380,
    backgroundColor: '#FFFAF5',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 5,
    overflow: 'hidden',
  },
  cardInner: {
    flex: 1,
  },
  imagePlaceholder: {
    height: '55%',
  },
  imageGradientLeft: {
    flex: 1,
    backgroundColor: '#EAD8C0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageGradientRight: {
    flex: 1,
    backgroundColor: '#DDD8E4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  restaurantImage: {
    width: '100%',
    height: '100%',
  },
  cardContent: {
    padding: 14,
    flex: 1,
    justifyContent: 'space-between',
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3D2B1A',
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7A6A5A',
  },
  addressText: {
    fontSize: 11,
    color: '#A89080',
    flex: 1,
  },
  vsContainer: {
    position: 'absolute',
    zIndex: 10,
    alignSelf: 'center',
  },
  vsCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#C4A882',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#F5EDE0',
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  vsText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
    fontStyle: 'italic',
  },
});