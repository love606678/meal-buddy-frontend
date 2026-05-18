import React, { useCallback, useRef, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import {
  StyleSheet, Text, View, ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import api from '@/utils/api';

export default function WaitingScreen() {
  const { id, ready_members: readyParam, total_members: totalParam, group_id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [readyMembers, setReadyMembers] = useState(Number(readyParam) || 0);
  const [totalMembers, setTotalMembers] = useState(Number(totalParam) || 0);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const startAnimation = () => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 900, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false
    );
  };

  const startPolling = () => {
    pollingRef.current = setInterval(async () => {
      try {
        const response = await api.get(`/api/groups/${group_id}/current-decision`);
        const readyCount = response.data.ready_members ?? 0;
        const total = response.data.total_members ?? 0;

        setReadyMembers(readyCount);
        setTotalMembers(total);

        if (response.data.all_ready) {
          if (pollingRef.current) clearInterval(pollingRef.current);
          router.replace(`/decision/${id}` as any);
        }
      } catch (error) {
        console.error('輪詢失敗', error);
      }
    }, 3000);
  };

  useFocusEffect(
    useCallback(() => {
      startPolling();
      startAnimation();
      return () => {
        if (pollingRef.current) clearInterval(pollingRef.current);
      };
    }, [id])
  );

  const progress = totalMembers > 0 ? readyMembers / totalMembers : 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* 呼吸動畫圓圈 */}
      <Animated.View style={[styles.circleOuter, animatedStyle]}>
        <View style={styles.circleInner}>
          <ActivityIndicator color="#C4A882" size="large" />
        </View>
      </Animated.View>

      <Text style={styles.title}>等待其他人準備</Text>
      <Text style={styles.status}>
        已準備 {readyMembers} / {totalMembers} 人
      </Text>

      {/* 進度條 */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
      </View>

      <Text style={styles.hint}>所有人準備好後自動開始海選</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EDE0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  circleOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(196, 168, 130, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 36,
  },
  circleInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(196, 168, 130, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3D2B1A',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  status: {
    fontSize: 17,
    color: '#C4A882',
    fontWeight: '700',
    marginBottom: 24,
  },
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
  hint: {
    fontSize: 14,
    color: '#A89080',
    letterSpacing: 0.3,
  },
});