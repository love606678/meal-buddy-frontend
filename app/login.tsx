// // // 滿版背景圖版本
// // import React, { useState } from 'react';
// // import {
// //   StyleSheet, Text, View, TextInput,
// //   TouchableOpacity, Alert, ActivityIndicator,
// //   KeyboardAvoidingView, Platform, ImageBackground,
// //   Dimensions
// // } from 'react-native';
// // import { useRouter } from 'expo-router';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import api from '@/utils/api';

// // const { width, height } = Dimensions.get('window');

// // export default function LoginScreen() {
// //   const router = useRouter();
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [focusedInput, setFocusedInput] = useState<string | null>(null);

// //   const handleLogin = async () => {
// //     if (!email || !password) {
// //       Alert.alert('提示', '請輸入帳號和密碼');
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       const response = await api.post('/api/login', { email, password });
// //       const token = response.data.token;
// //       await AsyncStorage.setItem('token', token);
// //       router.replace('/(tabs)');
// //     } catch (error) {
// //       Alert.alert('登入失敗', '帳號或密碼錯誤');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <ImageBackground
// //       source={require('@/assets/images/login.png')}
// //       style={styles.background}
// //       resizeMode="cover"
// //     >
// //       {/* 全屏半透明遮罩讓背景不那麼搶眼 */}
// //       <View style={styles.overlay} />

// //       <KeyboardAvoidingView
// //         style={styles.container}
// //         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       >
// //         <View style={styles.inner}>
// //           {/* 標題 */}
// //           <Text style={styles.title}>飯友</Text>
// //           <Text style={styles.subtitle}>跟朋友一起決定今天吃什麼</Text>

// //           {/* 懸浮表單卡片 */}
// //           <View style={styles.card}>
// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'email' && styles.inputContainerFocused
// //             ]}>
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Email"
// //                 placeholderTextColor="#aaa"
// //                 value={email}
// //                 onChangeText={setEmail}
// //                 autoCapitalize="none"
// //                 keyboardType="email-address"
// //                 onFocus={() => setFocusedInput('email')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //             </View>

// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'password' && styles.inputContainerFocused
// //             ]}>
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="密碼"
// //                 placeholderTextColor="#aaa"
// //                 value={password}
// //                 onChangeText={setPassword}
// //                 secureTextEntry
// //                 onFocus={() => setFocusedInput('password')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //             </View>

// //             <TouchableOpacity
// //               style={[styles.button, loading && styles.buttonDisabled]}
// //               onPress={handleLogin}
// //               disabled={loading}
// //               activeOpacity={0.8}
// //             >
// //               {loading
// //                 ? <ActivityIndicator color="#fff" />
// //                 : <Text style={styles.buttonText}>登入</Text>
// //               }
// //             </TouchableOpacity>

// //             <View style={styles.footer}>
// //               <Text style={styles.footerText}>還沒有帳號？</Text>
// //               <TouchableOpacity onPress={() => router.push('/register' as any)}>
// //                 <Text style={styles.registerText}>立即註冊</Text>
// //               </TouchableOpacity>
// //             </View>
// //           </View>
// //         </View>
// //       </KeyboardAvoidingView>
// //     </ImageBackground>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   background: {
// //     flex: 1,
// //     width: width,
// //     height: height,
// //   },
// //   overlay: {
// //     ...StyleSheet.absoluteFillObject,
// //     backgroundColor: 'rgba(255, 248, 240, 0.45)',
// //   },
// //   container: {
// //     flex: 1,
// //   },
// //   inner: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     padding: 28,
// //   },
// //   title: {
// //     fontSize: 52,
// //     fontWeight: '800',
// //     color: '#1A1A1A',
// //     letterSpacing: 4,
// //     marginBottom: 8,
// //     textShadowColor: 'rgba(255,255,255,0.8)',
// //     textShadowOffset: { width: 0, height: 1 },
// //     textShadowRadius: 4,
// //   },
// //   subtitle: {
// //     fontSize: 14,
// //     color: '#444',
// //     letterSpacing: 0.5,
// //     marginBottom: 40,
// //   },
// //   card: {
// //     width: '100%',
// //     backgroundColor: 'rgba(255, 255, 255, 0.75)',
// //     borderRadius: 24,
// //     padding: 24,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 8 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 20,
// //     elevation: 8,
// //     // 毛玻璃效果（iOS）
// //     backdropFilter: 'blur(10px)',
// //   },
// //   inputContainer: {
// //     backgroundColor: 'rgba(255, 255, 255, 0.8)',
// //     borderRadius: 12,
// //     marginBottom: 12,
// //     borderWidth: 1.5,
// //     borderColor: 'rgba(240, 240, 240, 0.8)',
// //   },
// //   inputContainerFocused: {
// //     borderColor: '#FF6B35',
// //     backgroundColor: '#fff',
// //   },
// //   input: {
// //     padding: 16,
// //     fontSize: 16,
// //     color: '#1A1A1A',
// //   },
// //   button: {
// //     backgroundColor: '#FF6B35',
// //     padding: 17,
// //     borderRadius: 12,
// //     alignItems: 'center',
// //     marginTop: 4,
// //     shadowColor: '#FF6B35',
// //     shadowOffset: { width: 0, height: 4 },
// //     shadowOpacity: 0.35,
// //     shadowRadius: 8,
// //     elevation: 4,
// //   },
// //   buttonDisabled: {
// //     opacity: 0.7,
// //   },
// //   buttonText: {
// //     color: '#fff',
// //     fontSize: 17,
// //     fontWeight: '700',
// //     letterSpacing: 1,
// //   },
// //   footer: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 18,
// //     gap: 6,
// //   },
// //   footerText: {
// //     fontSize: 15,
// //     color: '#888',
// //   },
// //   registerText: {
// //     fontSize: 15,
// //     color: '#FF6B35',
// //     fontWeight: '600',
// //   },
// // });

// // // 漂浮圖片(中間小區塊版)
// // import React, { useEffect, useState } from 'react';
// // import {
// //   StyleSheet, Text, View, TextInput,
// //   TouchableOpacity, Alert, ActivityIndicator,
// //   KeyboardAvoidingView, Platform, Dimensions, Image
// // } from 'react-native';
// // import { useRouter } from 'expo-router';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
// // import { LinearGradient } from 'expo-linear-gradient';
// // import Animated, {
// //   useSharedValue,
// //   useAnimatedStyle,
// //   withRepeat,
// //   withTiming,
// //   withSequence,
// //   Easing,
// // } from 'react-native-reanimated';
// // import api from '@/utils/api';

// // const { width, height } = Dimensions.get('window');

// // // 飄動食物的設定
// // const FOOD_ITEMS = [
// //   { source: require('@/assets/images/food1.png'), size: 120, startX: -140, startY: height * 0.1, duration: 8000, delay: 0 },
// //   { source: require('@/assets/images/food1.png'), size: 90, startX: -110, startY: height * 0.4, duration: 10000, delay: 2000 },
// //   { source: require('@/assets/images/food1.png'), size: 100, startX: -120, startY: height * 0.7, duration: 9000, delay: 4000 },
// //   { source: require('@/assets/images/food1.png'), size: 80, startX: width + 20, startY: height * 0.2, duration: 11000, delay: 1000 },
// //   { source: require('@/assets/images/food1.png'), size: 110, startX: width + 20, startY: height * 0.6, duration: 8500, delay: 3000 },
// // ];

// // function FloatingFood({ source, size, startX, startY, duration, delay }: {
// //   source: any;
// //   size: number;
// //   startX: number;
// //   startY: number;
// //   duration: number;
// //   delay: number;
// // }) {
// //   const translateX = useSharedValue(startX);
// //   const translateY = useSharedValue(startY);
// //   const opacity = useSharedValue(0);

// //   useEffect(() => {
// //     const isFromLeft = startX < 0;
// //     const endX = isFromLeft ? width + size : -size;

// //     setTimeout(() => {
// //       opacity.value = withTiming(0.85, { duration: 800 });
// //       translateX.value = withRepeat(
// //         withTiming(endX, { duration, easing: Easing.linear }),
// //         -1,
// //         false
// //       );
// //       translateY.value = withRepeat(
// //         withSequence(
// //           withTiming(startY - 20, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //           withTiming(startY + 20, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //         ),
// //         -1,
// //         true
// //       );
// //     }, delay);
// //   }, []);

// //   const animatedStyle = useAnimatedStyle(() => ({
// //     transform: [
// //       { translateX: translateX.value },
// //       { translateY: translateY.value },
// //     ],
// //     opacity: opacity.value,
// //   }));

// //   return (
// //     <Animated.Image
// //       source={source}
// //       style={[{
// //         position: 'absolute',
// //         width: size,
// //         height: size,
// //       }, animatedStyle]}
// //       resizeMode="contain"
// //     />
// //   );
// // }

// // export default function LoginScreen() {
// //   const router = useRouter();
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [focusedInput, setFocusedInput] = useState<string | null>(null);

// //   const handleLogin = async () => {
// //     if (!email || !password) {
// //       Alert.alert('提示', '請輸入帳號和密碼');
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       const response = await api.post('/api/login', { email, password });
// //       const token = response.data.token;
// //       await AsyncStorage.setItem('token', token);
// //       router.replace('/(tabs)');
// //     } catch (error) {
// //       Alert.alert('登入失敗', '帳號或密碼錯誤');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       {/* 背景漸層 */}
// //       <LinearGradient
// //         colors={['#FFF5EF', '#FFF9F6', '#ffffff']}
// //         style={StyleSheet.absoluteFillObject}
// //       />

// //       {/* 飄動食物 */}
// //       {FOOD_ITEMS.map((item, index) => (
// //         <FloatingFood key={index} {...item} />
// //       ))}

// //       <KeyboardAvoidingView
// //         style={styles.flex}
// //         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       >
// //         <View style={styles.inner}>
// //           {/* Logo區 */}
// //           <View style={styles.headerSection}>
// //             <Text style={styles.brandName}>飯友</Text>
// //             <Text style={styles.slogan}>跟朋友一起決定今天吃什麼</Text>
// //           </View>

// //           {/* 表單卡片 */}
// //           <View style={styles.formCard}>
// //             <Text style={styles.formTitle}>歡迎回來</Text>

// //             {/* Email */}
// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'email' && styles.inputContainerFocused
// //             ]}>
// //               <Mail size={20} color={focusedInput === 'email' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="電子郵件"
// //                 placeholderTextColor="#BBB"
// //                 value={email}
// //                 onChangeText={setEmail}
// //                 autoCapitalize="none"
// //                 keyboardType="email-address"
// //                 onFocus={() => setFocusedInput('email')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //             </View>

// //             {/* 密碼 */}
// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'password' && styles.inputContainerFocused
// //             ]}>
// //               <Lock size={20} color={focusedInput === 'password' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="密碼"
// //                 placeholderTextColor="#BBB"
// //                 value={password}
// //                 onChangeText={setPassword}
// //                 secureTextEntry={!showPassword}
// //                 onFocus={() => setFocusedInput('password')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //               <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// //                 {showPassword
// //                   ? <EyeOff size={20} color="#CCC" />
// //                   : <Eye size={20} color="#CCC" />
// //                 }
// //               </TouchableOpacity>
// //             </View>

// //             {/* 登入按鈕 */}
// //             <TouchableOpacity
// //               onPress={handleLogin}
// //               disabled={loading}
// //               activeOpacity={0.85}
// //             >
// //               <LinearGradient
// //                 colors={['#FF6B35', '#FF8C42']}
// //                 start={{ x: 0, y: 0 }}
// //                 end={{ x: 1, y: 0 }}
// //                 style={[styles.loginBtn, loading && { opacity: 0.7 }]}
// //               >
// //                 {loading
// //                   ? <ActivityIndicator color="#fff" />
// //                   : <>
// //                       <Text style={styles.loginBtnText}>登入</Text>
// //                       <ArrowRight size={20} color="#fff" />
// //                     </>
// //                 }
// //               </LinearGradient>
// //             </TouchableOpacity>
// //           </View>

// //           {/* 底部 */}
// //           <View style={styles.footer}>
// //             <Text style={styles.footerText}>還沒有帳號？</Text>
// //             <TouchableOpacity onPress={() => router.push('/register' as any)}>
// //               <Text style={styles.registerLink}>立即註冊</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </KeyboardAvoidingView>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },
// //   flex: { flex: 1 },
// //   inner: {
// //     flex: 1,
// //     paddingHorizontal: 28,
// //     justifyContent: 'center',
// //     zIndex: 1,
// //   },
// //   headerSection: {
// //     alignItems: 'center',
// //     marginBottom: 44,
// //   },
// //   brandName: {
// //     fontSize: 48,
// //     fontWeight: '800',
// //     color: '#1A1A1A',
// //     letterSpacing: 4,
// //     marginBottom: 10,
// //   },
// //   slogan: {
// //     fontSize: 14,
// //     color: '#999',
// //     letterSpacing: 0.5,
// //   },
// //   formCard: {
// //     backgroundColor: 'rgba(255,255,255,0.92)',
// //     borderRadius: 32,
// //     padding: 24,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 16 },
// //     shadowOpacity: 0.06,
// //     shadowRadius: 30,
// //     elevation: 8,
// //   },
// //   formTitle: {
// //     fontSize: 18,
// //     fontWeight: '700',
// //     color: '#1A1A1A',
// //     marginBottom: 20,
// //     textAlign: 'center',
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#FAFAFA',
// //     borderRadius: 16,
// //     paddingHorizontal: 16,
// //     height: 56,
// //     marginBottom: 14,
// //     borderWidth: 1.5,
// //     borderColor: '#F0F0F0',
// //   },
// //   inputContainerFocused: {
// //     borderColor: '#FF6B35',
// //     backgroundColor: '#FFF9F7',
// //   },
// //   inputIcon: { marginRight: 12 },
// //   input: {
// //     flex: 1,
// //     fontSize: 16,
// //     color: '#1A1A1A',
// //   },
// //   loginBtn: {
// //     flexDirection: 'row',
// //     height: 56,
// //     borderRadius: 18,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     gap: 8,
// //     marginTop: 4,
// //     shadowColor: '#FF6B35',
// //     shadowOffset: { width: 0, height: 6 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 10,
// //     elevation: 4,
// //   },
// //   loginBtnText: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: '700',
// //   },
// //   footer: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 28,
// //     gap: 6,
// //   },
// //   footerText: { color: '#999', fontSize: 15 },
// //   registerLink: {
// //     color: '#FF6B35',
// //     fontSize: 15,
// //     fontWeight: '700',
// //   },
// // });

// // // 漂浮圖片(中間小區塊版)
// // import React, { useEffect, useState } from 'react';
// // import {
// //   StyleSheet, Text, View, TextInput,
// //   TouchableOpacity, Alert, ActivityIndicator,
// //   KeyboardAvoidingView, Platform, Dimensions, Image
// // } from 'react-native';
// // import { useRouter } from 'expo-router';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
// // import { LinearGradient } from 'expo-linear-gradient';
// // import Animated, {
// //   useSharedValue,
// //   useAnimatedStyle,
// //   withRepeat,
// //   withTiming,
// //   withSequence,
// //   Easing,
// // } from 'react-native-reanimated';
// // import api from '@/utils/api';

// // const { width, height } = Dimensions.get('window');

// // // 飄動食物的設定
// // const FOOD_ITEMS = [
// //   { source: require('@/assets/images/food1.png'), size: 120, startX: -140, startY: height * 0.1, duration: 8000, delay: 0 },
// //   { source: require('@/assets/images/food1.png'), size: 90, startX: -110, startY: height * 0.4, duration: 10000, delay: 2000 },
// //   { source: require('@/assets/images/food1.png'), size: 100, startX: -120, startY: height * 0.7, duration: 9000, delay: 4000 },
// //   { source: require('@/assets/images/food1.png'), size: 80, startX: width + 20, startY: height * 0.2, duration: 11000, delay: 1000 },
// //   { source: require('@/assets/images/food1.png'), size: 110, startX: width + 20, startY: height * 0.6, duration: 8500, delay: 3000 },
// // ];

// // function FloatingFood({ source, size, startX, startY, duration, delay }: {
// //   source: any;
// //   size: number;
// //   startX: number;
// //   startY: number;
// //   duration: number;
// //   delay: number;
// // }) {
// //   const translateX = useSharedValue(startX);
// //   const translateY = useSharedValue(startY);
// //   const opacity = useSharedValue(0);

// //   useEffect(() => {
// //     const isFromLeft = startX < 0;
// //     const endX = isFromLeft ? width + size : -size;

// //     translateX.value = startX;
// //     translateY.value = startY;
// //     opacity.value = 0;

// //     setTimeout(() => {
// //       opacity.value = withTiming(1, { duration: 300 });

// //       translateX.value = withRepeat(
// //         withSequence(
// //           withTiming(startX, { duration: 0 }),
// //           withTiming(endX, { duration, easing: Easing.linear }),
// //         ),
// //         -1,
// //         false
// //       );

// //       translateY.value = withRepeat(
// //         withSequence(
// //           withTiming(startY - 20, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //           withTiming(startY + 20, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //         ),
// //         -1,
// //         true
// //       );
// //     }, delay);
// //   }, []);

// //   const animatedStyle = useAnimatedStyle(() => ({
// //     transform: [
// //       { translateX: translateX.value },
// //       { translateY: translateY.value },
// //     ],
// //     opacity: opacity.value,
// //   }));

// //   return (
// //     <Animated.Image
// //       source={source}
// //       style={[{
// //         position: 'absolute',
// //         width: size,
// //         height: size,
// //       }, animatedStyle]}
// //       resizeMode="contain"
// //     />
// //   );
// // }

// // export default function LoginScreen() {
// //   const router = useRouter();
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [focusedInput, setFocusedInput] = useState<string | null>(null);

// //   const handleLogin = async () => {
// //     if (!email || !password) {
// //       Alert.alert('提示', '請輸入帳號和密碼');
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       const response = await api.post('/api/login', { email, password });
// //       const token = response.data.token;
// //       await AsyncStorage.setItem('token', token);
// //       router.replace('/(tabs)');
// //     } catch (error) {
// //       Alert.alert('登入失敗', '帳號或密碼錯誤');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       {/* 背景漸層 */}
// //       <LinearGradient
// //         colors={['#FFF5EF', '#FFF9F6', '#ffffff']}
// //         style={StyleSheet.absoluteFillObject}
// //       />

// //       {/* 飄動食物 */}
// //       {FOOD_ITEMS.map((item, index) => (
// //         <FloatingFood key={index} {...item} />
// //       ))}

// //       <KeyboardAvoidingView
// //         style={styles.flex}
// //         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       >
// //         <View style={styles.inner}>
// //           <View style={styles.mainCard}>
// //             {/* Logo區 */}
// //             <View style={styles.headerSection}>
// //               <Text style={styles.brandName}>飯友</Text>
// //               <Text style={styles.slogan}>跟朋友一起決定今天吃什麼</Text>
// //             </View>

// //             {/* 表單 */}
// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'email' && styles.inputContainerFocused
// //             ]}>
// //               <Mail size={20} color={focusedInput === 'email' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="電子郵件"
// //                 placeholderTextColor="#BBB"
// //                 value={email}
// //                 onChangeText={setEmail}
// //                 autoCapitalize="none"
// //                 keyboardType="email-address"
// //                 onFocus={() => setFocusedInput('email')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //             </View>

// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'password' && styles.inputContainerFocused
// //             ]}>
// //               <Lock size={20} color={focusedInput === 'password' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="密碼"
// //                 placeholderTextColor="#BBB"
// //                 value={password}
// //                 onChangeText={setPassword}
// //                 secureTextEntry={!showPassword}
// //                 onFocus={() => setFocusedInput('password')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //               <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// //                 {showPassword
// //                   ? <EyeOff size={20} color="#CCC" />
// //                   : <Eye size={20} color="#CCC" />
// //                 }
// //               </TouchableOpacity>
// //             </View>

// //             <TouchableOpacity
// //               onPress={handleLogin}
// //               disabled={loading}
// //               activeOpacity={0.85}
// //             >
// //               <LinearGradient
// //                 colors={['#FF6B35', '#FF8C42']}
// //                 start={{ x: 0, y: 0 }}
// //                 end={{ x: 1, y: 0 }}
// //                 style={[styles.loginBtn, loading && { opacity: 0.7 }]}
// //               >
// //                 {loading
// //                   ? <ActivityIndicator color="#fff" />
// //                   : <>
// //                       <Text style={styles.loginBtnText}>登入</Text>
// //                       <ArrowRight size={20} color="#fff" />
// //                     </>
// //                 }
// //               </LinearGradient>
// //             </TouchableOpacity>

// //             {/* 底部 */}
// //             <View style={styles.footer}>
// //               <Text style={styles.footerText}>還沒有帳號？</Text>
// //               <TouchableOpacity onPress={() => router.push('/register' as any)}>
// //                 <Text style={styles.registerLink}>立即註冊</Text>
// //               </TouchableOpacity>
// //             </View>
// //           </View>
// //         </View>
// //       </KeyboardAvoidingView>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },
// //   flex: { flex: 1 },
// //   inner: {
// //     flex: 1,
// //     paddingHorizontal: 28,
// //     justifyContent: 'center',
// //     zIndex: 1,
// //   },
// //   mainCard: {
// //     backgroundColor: 'rgba(255,255,255,0.92)',
// //     borderRadius: 32,
// //     padding: 28,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 16 },
// //     shadowOpacity: 0.06,
// //     shadowRadius: 30,
// //     elevation: 8,
// //     zIndex: 10,
// //   },
// //   headerSection: {
// //     alignItems: 'center',
// //     marginBottom: 28,
// //   },
// //   brandName: {
// //     fontSize: 48,
// //     fontWeight: '800',
// //     color: '#1A1A1A',
// //     letterSpacing: 4,
// //     marginBottom: 10,
// //   },
// //   slogan: {
// //     fontSize: 14,
// //     color: '#999',
// //     letterSpacing: 0.5,
// //   },
// //   formCard: {
// //     backgroundColor: 'rgba(255,255,255,0.92)',
// //     borderRadius: 32,
// //     padding: 24,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 16 },
// //     shadowOpacity: 0.06,
// //     shadowRadius: 30,
// //     elevation: 8,
// //   },
// //   formTitle: {
// //     fontSize: 18,
// //     fontWeight: '700',
// //     color: '#1A1A1A',
// //     marginBottom: 20,
// //     textAlign: 'center',
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#FAFAFA',
// //     borderRadius: 16,
// //     paddingHorizontal: 16,
// //     height: 56,
// //     marginBottom: 14,
// //     borderWidth: 1.5,
// //     borderColor: '#F0F0F0',
// //   },
// //   inputContainerFocused: {
// //     borderColor: '#FF6B35',
// //     backgroundColor: '#FFF9F7',
// //   },
// //   inputIcon: { marginRight: 12 },
// //   input: {
// //     flex: 1,
// //     fontSize: 16,
// //     color: '#1A1A1A',
// //   },
// //   loginBtn: {
// //     flexDirection: 'row',
// //     height: 56,
// //     borderRadius: 18,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     gap: 8,
// //     marginTop: 4,
// //     shadowColor: '#FF6B35',
// //     shadowOffset: { width: 0, height: 6 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 10,
// //     elevation: 4,
// //   },
// //   loginBtnText: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: '700',
// //   },
// //   footer: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 20,
// //     gap: 6,
// //   },
// //   footerText: { color: '#999', fontSize: 15 },
// //   registerLink: {
// //     color: '#FF6B35',
// //     fontSize: 15,
// //     fontWeight: '700',
// //   },
// // });

// // // 飄動文字(高度固定版)
// // import React, { useEffect, useState } from 'react';
// // import {
// //   StyleSheet, Text, View, TextInput,
// //   TouchableOpacity, Alert, ActivityIndicator,
// //   KeyboardAvoidingView, Platform, Dimensions
// // } from 'react-native';
// // import { useRouter } from 'expo-router';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
// // import { LinearGradient } from 'expo-linear-gradient';
// // import Animated, {
// //   useSharedValue,
// //   useAnimatedStyle,
// //   withRepeat,
// //   withTiming,
// //   withSequence,
// //   Easing,
// // } from 'react-native-reanimated';
// // import api from '@/utils/api';

// // const { width, height } = Dimensions.get('window');

// // const BUBBLES = [
// //   { text: '等等吃什麼？', fromLeft: true, startY: height * 0.08, duration: 9000, delay: 0 },
// //   { text: '午餐吃哪裡好？', fromLeft: false, startY: height * 0.18, duration: 11000, delay: 1500 },
// //   { text: '今天想吃日式', fromLeft: true, startY: height * 0.30, duration: 8500, delay: 3000 },
// //   { text: '我想吃火鍋！', fromLeft: false, startY: height * 0.42, duration: 10000, delay: 500 },
// //   { text: '附近有什麼好吃的？', fromLeft: true, startY: height * 0.55, duration: 9500, delay: 2000 },
// //   { text: '晚餐吃什麼啦', fromLeft: false, startY: height * 0.65, duration: 8000, delay: 4000 },
// //   { text: '隨便你決定吧', fromLeft: true, startY: height * 0.75, duration: 10500, delay: 1000 },
// //   { text: '吃燒肉如何？', fromLeft: false, startY: height * 0.85, duration: 9000, delay: 3500 },
// // ];

// // function FloatingBubble({ text, fromLeft, startY, duration, delay }: {
// //   text: string;
// //   fromLeft: boolean;
// //   startY: number;
// //   duration: number;
// //   delay: number;
// // }) {
// //   const startX = fromLeft ? -250 : width + 20;
// //   const endX = fromLeft ? width + 20 : -250;

// //   const translateX = useSharedValue(startX);
// //   const translateY = useSharedValue(startY);
// //   const opacity = useSharedValue(0);

// //   useEffect(() => {
// //     translateX.value = startX;
// //     translateY.value = startY;
// //     opacity.value = 0;

// //     setTimeout(() => {
// //       opacity.value = withTiming(0.9, { duration: 400 });

// //       translateX.value = withRepeat(
// //         withSequence(
// //           withTiming(startX, { duration: 0 }),
// //           withTiming(endX, { duration, easing: Easing.linear }),
// //         ),
// //         -1,
// //         false
// //       );

// //       translateY.value = withRepeat(
// //         withSequence(
// //           withTiming(startY - 12, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //           withTiming(startY + 12, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //         ),
// //         -1,
// //         true
// //       );
// //     }, delay);
// //   }, []);

// //   const animatedStyle = useAnimatedStyle(() => ({
// //     transform: [
// //       { translateX: translateX.value },
// //       { translateY: translateY.value },
// //     ],
// //     opacity: opacity.value,
// //   }));

// //   return (
// //     <Animated.View style={[styles.bubble, animatedStyle]}>
// //       <Text style={styles.bubbleText}>{text}</Text>
// //     </Animated.View>
// //   );
// // }

// // export default function LoginScreen() {
// //   const router = useRouter();
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [focusedInput, setFocusedInput] = useState<string | null>(null);

// //   const handleLogin = async () => {
// //     if (!email || !password) {
// //       Alert.alert('提示', '請輸入帳號和密碼');
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       const response = await api.post('/api/login', { email, password });
// //       const token = response.data.token;
// //       await AsyncStorage.setItem('token', token);
// //       router.replace('/(tabs)');
// //     } catch (error) {
// //       Alert.alert('登入失敗', '帳號或密碼錯誤');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       {/* 背景漸層 */}
// //       <LinearGradient
// //         colors={['#FFF5EF', '#FFF9F6', '#ffffff']}
// //         style={StyleSheet.absoluteFillObject}
// //       />

// //       {/* 飄動訊息泡泡 */}
// //       {BUBBLES.map((item, index) => (
// //         <FloatingBubble key={index} {...item} />
// //       ))}

// //       <KeyboardAvoidingView
// //         style={styles.flex}
// //         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       >
// //         <View style={styles.inner}>
// //           <View style={styles.mainCard}>
// //             {/* Logo區 */}
// //             <View style={styles.headerSection}>
// //               <Text style={styles.brandName}>飯友</Text>
// //               <Text style={styles.slogan}>跟朋友一起決定今天吃什麼</Text>
// //             </View>

// //             {/* Email */}
// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'email' && styles.inputContainerFocused
// //             ]}>
// //               <Mail size={20} color={focusedInput === 'email' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="電子郵件"
// //                 placeholderTextColor="#BBB"
// //                 value={email}
// //                 onChangeText={setEmail}
// //                 autoCapitalize="none"
// //                 keyboardType="email-address"
// //                 onFocus={() => setFocusedInput('email')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //             </View>

// //             {/* 密碼 */}
// //             <View style={[
// //               styles.inputContainer,
// //               focusedInput === 'password' && styles.inputContainerFocused
// //             ]}>
// //               <Lock size={20} color={focusedInput === 'password' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="密碼"
// //                 placeholderTextColor="#BBB"
// //                 value={password}
// //                 onChangeText={setPassword}
// //                 secureTextEntry={!showPassword}
// //                 onFocus={() => setFocusedInput('password')}
// //                 onBlur={() => setFocusedInput(null)}
// //               />
// //               <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// //                 {showPassword
// //                   ? <EyeOff size={20} color="#CCC" />
// //                   : <Eye size={20} color="#CCC" />
// //                 }
// //               </TouchableOpacity>
// //             </View>

// //             {/* 登入按鈕 */}
// //             <TouchableOpacity
// //               onPress={handleLogin}
// //               disabled={loading}
// //               activeOpacity={0.85}
// //             >
// //               <LinearGradient
// //                 colors={['#FF6B35', '#FF8C42']}
// //                 start={{ x: 0, y: 0 }}
// //                 end={{ x: 1, y: 0 }}
// //                 style={[styles.loginBtn, loading && { opacity: 0.7 }]}
// //               >
// //                 {loading
// //                   ? <ActivityIndicator color="#fff" />
// //                   : <>
// //                       <Text style={styles.loginBtnText}>登入</Text>
// //                       <ArrowRight size={20} color="#fff" />
// //                     </>
// //                 }
// //               </LinearGradient>
// //             </TouchableOpacity>

// //             {/* 底部 */}
// //             <View style={styles.footer}>
// //               <Text style={styles.footerText}>還沒有帳號？</Text>
// //               <TouchableOpacity onPress={() => router.push('/register' as any)}>
// //                 <Text style={styles.registerLink}>立即註冊</Text>
// //               </TouchableOpacity>
// //             </View>
// //           </View>
// //         </View>
// //       </KeyboardAvoidingView>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },
// //   flex: { flex: 1 },
// //   bubble: {
// //     position: 'absolute',
// //     backgroundColor: 'rgba(255, 255, 255, 0.88)',
// //     borderRadius: 20,
// //     paddingHorizontal: 16,
// //     paddingVertical: 10,
// //     shadowColor: '#FF6B35',
// //     shadowOffset: { width: 0, height: 3 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 8,
// //     elevation: 3,
// //     borderWidth: 1,
// //     borderColor: 'rgba(255, 107, 53, 0.15)',
// //   },
// //   bubbleText: {
// //     fontSize: 14,
// //     fontWeight: '600',
// //     color: '#4A4A4A',
// //   },
// //   inner: {
// //     flex: 1,
// //     paddingHorizontal: 28,
// //     justifyContent: 'center',
// //     zIndex: 1,
// //   },
// //   mainCard: {
// //     backgroundColor: 'rgba(255,255,255,0.92)',
// //     borderRadius: 32,
// //     padding: 28,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 16 },
// //     shadowOpacity: 0.06,
// //     shadowRadius: 30,
// //     elevation: 8,
// //     zIndex: 10,
// //   },
// //   headerSection: {
// //     alignItems: 'center',
// //     marginBottom: 28,
// //   },
// //   brandName: {
// //     fontSize: 48,
// //     fontWeight: '800',
// //     color: '#1A1A1A',
// //     letterSpacing: 4,
// //     marginBottom: 10,
// //   },
// //   slogan: {
// //     fontSize: 14,
// //     color: '#999',
// //     letterSpacing: 0.5,
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#FAFAFA',
// //     borderRadius: 16,
// //     paddingHorizontal: 16,
// //     height: 56,
// //     marginBottom: 14,
// //     borderWidth: 1.5,
// //     borderColor: '#F0F0F0',
// //   },
// //   inputContainerFocused: {
// //     borderColor: '#FF6B35',
// //     backgroundColor: '#FFF9F7',
// //   },
// //   inputIcon: { marginRight: 12 },
// //   input: {
// //     flex: 1,
// //     fontSize: 16,
// //     color: '#1A1A1A',
// //   },
// //   loginBtn: {
// //     flexDirection: 'row',
// //     height: 56,
// //     borderRadius: 18,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     gap: 8,
// //     marginTop: 4,
// //     shadowColor: '#FF6B35',
// //     shadowOffset: { width: 0, height: 6 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 10,
// //     elevation: 4,
// //   },
// //   loginBtnText: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: '700',
// //   },
// //   footer: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 20,
// //     gap: 6,
// //   },
// //   footerText: { color: '#999', fontSize: 15 },
// //   registerLink: {
// //     color: '#FF6B35',
// //     fontSize: 15,
// //     fontWeight: '700',
// //   },
// // });

// import React, { useEffect, useState } from 'react';
// import {
//   StyleSheet, Text, View, TextInput,
//   TouchableOpacity, Alert, ActivityIndicator,
//   KeyboardAvoidingView, Platform, Dimensions
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withRepeat,
//   withTiming,
//   withSequence,
//   Easing,
//   runOnJS,
// } from 'react-native-reanimated';
// import api from '@/utils/api';

// const { width, height } = Dimensions.get('window');

// // const BUBBLES = [
// //   { text: '等等吃什麼？', fromLeft: true, startY: height * 0.08, duration: 9000, delay: 0 },
// //   { text: '午餐吃哪裡好？', fromLeft: false, startY: height * 0.18, duration: 11000, delay: 1500 },
// //   { text: '今天想吃日式', fromLeft: true, startY: height * 0.28, duration: 8500, delay: 3000 },
// //   { text: '我想吃火鍋！', fromLeft: false, startY: height * 0.38, duration: 10000, delay: 500 },
// //   { text: '附近有什麼好吃的？', fromLeft: true, startY: height * 0.50, duration: 9500, delay: 2000 },
// //   { text: '晚餐吃什麼啦', fromLeft: false, startY: height * 0.60, duration: 8000, delay: 4000 },
// //   { text: '隨便你決定吧', fromLeft: true, startY: height * 0.72, duration: 10500, delay: 1000 },
// //   { text: '吃燒肉如何？', fromLeft: false, startY: height * 0.82, duration: 9000, delay: 3500 },
// // ];
// const BUBBLES = [
//   // 第一條線（左→右）
//   { text: '等等吃什麼？', fromLeft: true, startY: height * 0.08, duration: 9000, delay: 0 },
//   { text: '要不要吃拉麵？', fromLeft: true, startY: height * 0.08, duration: 9000, delay: 3000 },
//   { text: '吃個麻辣鍋？', fromLeft: true, startY: height * 0.08, duration: 9000, delay: 6000 },

//   // 第二條線（右→左）
//   { text: '午餐吃哪裡好？', fromLeft: false, startY: height * 0.20, duration: 11000, delay: 1500 },
//   { text: '壽司好不好？', fromLeft: false, startY: height * 0.20, duration: 11000, delay: 5200 },
//   { text: '披薩怎麼樣？', fromLeft: false, startY: height * 0.20, duration: 11000, delay: 8800 },

//   // 第三條線（左→右）
//   { text: '今天想吃日式', fromLeft: true, startY: height * 0.34, duration: 8500, delay: 3000 },
//   { text: '隨便你決定吧', fromLeft: true, startY: height * 0.34, duration: 8500, delay: 6000 },

//   // 第四條線（右→左）
//   { text: '我想吃火鍋！', fromLeft: false, startY: height * 0.48, duration: 10000, delay: 500 },
//   { text: '吃燒肉如何？', fromLeft: false, startY: height * 0.48, duration: 10000, delay: 5000 },

//   // 第五條線（左→右）
//   { text: '附近有什麼好吃的？', fromLeft: true, startY: height * 0.62, duration: 9500, delay: 2000 },
//   { text: '晚餐吃什麼啦', fromLeft: true, startY: height * 0.62, duration: 9500, delay: 6700 },

//   // 第六條線（右→左）
//   { text: '吃個韓式烤肉？', fromLeft: false, startY: height * 0.76, duration: 8000, delay: 4000 },
//   { text: '牛肉麵好嗎？', fromLeft: false, startY: height * 0.76, duration: 8000, delay: 8000 },

//   // 第七條線（左→右）
//   { text: '泰式料理如何？', fromLeft: true, startY: height * 0.88, duration: 10500, delay: 1000 },
//   { text: '想吃炸雞！', fromLeft: true, startY: height * 0.88, duration: 10500, delay: 5500 },
// ];

// // function FloatingBubble({ text, fromLeft, startY, duration, delay }: {
// //   text: string;
// //   fromLeft: boolean;
// //   startY: number;
// //   duration: number;
// //   delay: number;
// // }) {
// //   const startX = fromLeft ? -250 : width + 20;
// //   const endX = fromLeft ? width + 20 : -250;

// //   const translateX = useSharedValue(startX);
// //   const translateY = useSharedValue(startY);
// //   const opacity = useSharedValue(0);

// //   useEffect(() => {
// //     translateX.value = startX;
// //     translateY.value = startY;
// //     opacity.value = 0;

// //     setTimeout(() => {
// //       opacity.value = withTiming(0.9, { duration: 400 });

// //       translateX.value = withRepeat(
// //         withSequence(
// //           withTiming(startX, { duration: 0 }),
// //           withTiming(endX, { duration, easing: Easing.linear }),
// //         ),
// //         -1,
// //         false
// //       );

// //       translateY.value = withRepeat(
// //         withSequence(
// //           withTiming(startY - 12, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //           withTiming(startY + 12, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
// //         ),
// //         -1,
// //         true
// //       );
// //     }, delay);
// //   }, []);

// //   const animatedStyle = useAnimatedStyle(() => ({
// //     transform: [
// //       { translateX: translateX.value },
// //       { translateY: translateY.value },
// //     ],
// //     opacity: opacity.value,
// //   }));

// //   return (
// //     <Animated.View style={[styles.bubble, animatedStyle]}>
// //       <Text style={styles.bubbleText}>{text}</Text>
// //     </Animated.View>
// //   );
// // }
// function FloatingBubble({ text, fromLeft, startY, duration, delay }: {
//   text: string;
//   fromLeft: boolean;
//   startY: number;
//   duration: number;
//   delay: number;
// }) {
//   const startX = fromLeft ? -250 : width + 20;
//   const endX = fromLeft ? width + 20 : -250;

//   const translateX = useSharedValue(startX);
//   const translateY = useSharedValue(startY);
//   const opacity = useSharedValue(0);
//   const currentY = useSharedValue(startY);

//   const startAnimation = () => {
//     const nextY = startY + (Math.random() * 100 - 50);
//     currentY.value = nextY;
//     translateY.value = nextY;

//     translateX.value = withTiming(endX, {
//       duration,
//       easing: Easing.linear,
//     }, (finished) => {
//       if (finished) {
//         translateX.value = startX;
//         runOnJS(startAnimation)();
//       }
//     });

//     translateY.value = withSequence(
//       withTiming(nextY - 12, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
//       withTiming(nextY + 12, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
//     );
//   };

//   useEffect(() => {
//     translateX.value = startX;
//     translateY.value = startY;
//     opacity.value = 0;

//     setTimeout(() => {
//       opacity.value = withTiming(0.9, { duration: 400 });
//       startAnimation();
//     }, delay);
//   }, []);

//   const animatedStyle = useAnimatedStyle(() => ({
//     transform: [
//       { translateX: translateX.value },
//       { translateY: translateY.value },
//     ],
//     opacity: opacity.value,
//   }));

//   return (
//     <Animated.View style={[styles.bubble, animatedStyle]}>
//       <Text style={styles.bubbleText}>{text}</Text>
//     </Animated.View>
//   );
// }

// export default function LoginScreen() {
//   const router = useRouter();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [focusedInput, setFocusedInput] = useState<string | null>(null);

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert('提示', '請輸入帳號和密碼');
//       return;
//     }
//     setLoading(true);
//     try {
//       const response = await api.post('/api/login', { email, password });
//       const token = response.data.token;
//       await AsyncStorage.setItem('token', token);
//       router.replace('/(tabs)');
//     } catch (error) {
//       Alert.alert('登入失敗', '帳號或密碼錯誤');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <LinearGradient
//         colors={['#FFF5EF', '#FFF9F6', '#ffffff']}
//         style={StyleSheet.absoluteFillObject}
//       />

//       {BUBBLES.map((item, index) => (
//         <FloatingBubble key={index} {...item} />
//       ))}

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       >
//         <View style={styles.inner}>
//           <View style={styles.mainCard}>
//             <View style={styles.headerSection}>
//               <Text style={styles.brandName}>飯友</Text>
//               <Text style={styles.slogan}>跟朋友一起決定今天吃什麼</Text>
//             </View>

//             <View style={[
//               styles.inputContainer,
//               focusedInput === 'email' && styles.inputContainerFocused
//             ]}>
//               <Mail size={20} color={focusedInput === 'email' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
//               <TextInput
//                 style={styles.input}
//                 placeholder="電子郵件"
//                 placeholderTextColor="#BBB"
//                 value={email}
//                 onChangeText={setEmail}
//                 autoCapitalize="none"
//                 keyboardType="email-address"
//                 onFocus={() => setFocusedInput('email')}
//                 onBlur={() => setFocusedInput(null)}
//               />
//             </View>

//             <View style={[
//               styles.inputContainer,
//               focusedInput === 'password' && styles.inputContainerFocused
//             ]}>
//               <Lock size={20} color={focusedInput === 'password' ? '#FF6B35' : '#CCC'} style={styles.inputIcon} />
//               <TextInput
//                 style={styles.input}
//                 placeholder="密碼"
//                 placeholderTextColor="#BBB"
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry={!showPassword}
//                 onFocus={() => setFocusedInput('password')}
//                 onBlur={() => setFocusedInput(null)}
//               />
//               <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
//                 {showPassword
//                   ? <EyeOff size={20} color="#CCC" />
//                   : <Eye size={20} color="#CCC" />
//                 }
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity
//               onPress={handleLogin}
//               disabled={loading}
//               activeOpacity={0.85}
//             >
//               <LinearGradient
//                 colors={['#FF6B35', '#FF8C42']}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 0 }}
//                 style={[styles.loginBtn, loading && { opacity: 0.7 }]}
//               >
//                 {loading
//                   ? <ActivityIndicator color="#fff" />
//                   : <>
//                       <Text style={styles.loginBtnText}>登入</Text>
//                       <ArrowRight size={20} color="#fff" />
//                     </>
//                 }
//               </LinearGradient>
//             </TouchableOpacity>

//             <View style={styles.footer}>
//               <Text style={styles.footerText}>還沒有帳號？</Text>
//               <TouchableOpacity onPress={() => router.push('/register' as any)}>
//                 <Text style={styles.registerLink}>立即註冊</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   flex: { flex: 1 },
//   bubble: {
//     position: 'absolute',
//     backgroundColor: 'rgba(255, 255, 255, 0.88)',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     shadowColor: '#FF6B35',
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//     borderWidth: 1,
//     borderColor: 'rgba(255, 107, 53, 0.15)',
//   },
//   bubbleText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#4A4A4A',
//   },
//   inner: {
//     flex: 1,
//     paddingHorizontal: 28,
//     justifyContent: 'center',
//     zIndex: 1,
//   },
//   mainCard: {
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 32,
//     padding: 28,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 16 },
//     shadowOpacity: 0.06,
//     shadowRadius: 30,
//     elevation: 8,
//     zIndex: 10,
//   },
//   headerSection: {
//     alignItems: 'center',
//     marginBottom: 28,
//   },
//   brandName: {
//     fontSize: 48,
//     fontWeight: '800',
//     color: '#1A1A1A',
//     letterSpacing: 4,
//     marginBottom: 10,
//   },
//   slogan: {
//     fontSize: 14,
//     color: '#999',
//     letterSpacing: 0.5,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FAFAFA',
//     borderRadius: 16,
//     paddingHorizontal: 16,
//     height: 56,
//     marginBottom: 14,
//     borderWidth: 1.5,
//     borderColor: '#F0F0F0',
//   },
//   inputContainerFocused: {
//     borderColor: '#FF6B35',
//     backgroundColor: '#FFF9F7',
//   },
//   inputIcon: { marginRight: 12 },
//   input: {
//     flex: 1,
//     fontSize: 16,
//     color: '#1A1A1A',
//   },
//   loginBtn: {
//     flexDirection: 'row',
//     height: 56,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: 8,
//     marginTop: 4,
//     shadowColor: '#FF6B35',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//     elevation: 4,
//   },
//   loginBtnText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '700',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 20,
//     gap: 6,
//   },
//   footerText: { color: '#999', fontSize: 15 },
//   registerLink: {
//     color: '#FF6B35',
//     fontSize: 15,
//     fontWeight: '700',
//   },
// });

import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, Dimensions, Image, Animated
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import api from '@/utils/api';

const { width, height } = Dimensions.get('window');

const FOOD_IMAGES = [
  require('@/assets/images/food_1.png'),
  require('@/assets/images/food_2.png'),
  require('@/assets/images/food_3.png'),
  require('@/assets/images/food_4.png'),
];

function FoodCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const illustrationSize = width * 0.72;

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % FOOD_IMAGES.length);
      }, 600);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={[styles.illustrationContainer, {
      width: illustrationSize,
      height: illustrationSize,
      borderRadius: illustrationSize / 2,

    }]}>
      <Image
        source={require('@/assets/images/buddy.png')}
        style={styles.illustrationImage}
        resizeMode="cover"
      />
      <Animated.Image
        source={FOOD_IMAGES[currentIndex]}
        style={[styles.illustrationImage, styles.illustrationAbsolute, { opacity: fadeAnim, marginLeft: -5 }]}
        resizeMode="cover"
      />
    </View>
  );
}

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('提示', '請輸入帳號和密碼');
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/api/login', { email, password });
      const token = response.data.token;
      await AsyncStorage.setItem('token', token);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('登入失敗', '帳號或密碼錯誤');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.inner}>
          {/* 圓形插圖區 */}
          <FoodCarousel />

          {/* 表單卡片 */}
          <View style={styles.mainCard}>
            <Text style={styles.brandName}>飯友</Text>
            <Text style={styles.slogan}>跟朋友一起決定今天吃什麼</Text>

            <View style={{ height: 20 }} />

            <View style={[
              styles.inputContainer,
              focusedInput === 'email' && styles.inputContainerFocused
            ]}>
              <Mail size={20} color={focusedInput === 'email' ? '#C4A882' : '#CCC'} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="電子郵件"
                placeholderTextColor="#BBB"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>

            <View style={[
              styles.inputContainer,
              focusedInput === 'password' && styles.inputContainerFocused
            ]}>
              <Lock size={20} color={focusedInput === 'password' ? '#C4A882' : '#CCC'} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="密碼"
                placeholderTextColor="#BBB"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword
                  ? <EyeOff size={20} color="#CCC" />
                  : <Eye size={20} color="#CCC" />
                }
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#C4A882', '#B89468']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.loginBtn, loading && { opacity: 0.7 }]}
              >
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <>
                      <Text style={styles.loginBtnText}>登入</Text>
                      <ArrowRight size={20} color="#fff" />
                    </>
                }
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>還沒有帳號？</Text>
              <TouchableOpacity onPress={() => router.push('/register' as any)}>
                <Text style={styles.registerLink}>立即註冊</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EDE0',
  },
  flex: { flex: 1 },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 24,
  },
  illustrationContainer: {
    overflow: 'hidden',
    backgroundColor: '#EDE0CC',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  illustrationAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  mainCard: {
    width: '100%',
    backgroundColor: '#FFFAF5',
    borderRadius: 36,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 10,
  },
  brandName: {
    fontSize: 32,
    fontWeight: '800',
    color: '#3D2B1A',
    letterSpacing: 3,
    textAlign: 'center',
  },
  slogan: {
    fontSize: 13,
    color: '#A89080',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5EDE0',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#EAD8C0',
  },
  inputContainerFocused: {
    borderColor: '#C4A882',
    backgroundColor: '#FFF8F0',
  },
  inputIcon: { marginRight: 12 },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#3D2B1A',
  },
  loginBtn: {
    flexDirection: 'row',
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    shadowColor: '#C4A882',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 6,
  },
  footerText: { color: '#A89080', fontSize: 14 },
  registerLink: {
    color: '#C4A882',
    fontSize: 14,
    fontWeight: '700',
  },
});