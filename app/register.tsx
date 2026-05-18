// import React, { useState } from 'react';
// import {
//   StyleSheet, Text, View, TextInput,
//   TouchableOpacity, Alert, ActivityIndicator,
//   KeyboardAvoidingView, Platform, ImageBackground,
//   Dimensions
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import api from '@/utils/api';

// const { width, height } = Dimensions.get('window');

// export default function RegisterScreen() {
//   const router = useRouter();
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [focusedInput, setFocusedInput] = useState<string | null>(null);

//   const handleRegister = async () => {
//     if (!name || !email || !password) {
//       Alert.alert('提示', '請填寫所有欄位');
//       return;
//     }
//     if (password.length < 6) {
//       Alert.alert('提示', '密碼至少需要6個字元');
//       return;
//     }
//     setLoading(true);
//     try {
//       const response = await api.post('/api/register', { name, email, password });
//       const token = response.data.token;
//       await AsyncStorage.setItem('token', token);
//       router.replace('/(tabs)');
//     } catch (error: any) {
//       const errors = error.response?.data?.errors;
//       if (errors?.email) {
//         Alert.alert('失敗', '請輸入正確的Email格式');
//       } else if (errors?.password) {
//         Alert.alert('失敗', '密碼至少需要6個字元');
//       } else {
//         Alert.alert('失敗', error.response?.data?.message || '註冊失敗，請再試一次');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ImageBackground
//       source={require('@/assets/images/login.png')}
//       style={styles.background}
//       resizeMode="contain"
//     >
//       <View style={styles.overlay} />

//       <KeyboardAvoidingView
//         style={styles.container}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       >
//         <View style={styles.inner}>
//           <Text style={styles.title}>建立帳號</Text>
//           <Text style={styles.subtitle}>加入飯友，一起決定今天吃什麼</Text>

//           <View style={styles.card}>
//             <View style={[
//               styles.inputContainer,
//               focusedInput === 'name' && styles.inputContainerFocused
//             ]}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="暱稱"
//                 placeholderTextColor="#aaa"
//                 value={name}
//                 onChangeText={setName}
//                 onFocus={() => setFocusedInput('name')}
//                 onBlur={() => setFocusedInput(null)}
//               />
//             </View>

//             <View style={[
//               styles.inputContainer,
//               focusedInput === 'email' && styles.inputContainerFocused
//             ]}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Email"
//                 placeholderTextColor="#aaa"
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
//               <TextInput
//                 style={styles.input}
//                 placeholder="密碼（至少6個字元）"
//                 placeholderTextColor="#aaa"
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry
//                 onFocus={() => setFocusedInput('password')}
//                 onBlur={() => setFocusedInput(null)}
//               />
//             </View>

//             <TouchableOpacity
//               style={[styles.button, loading && styles.buttonDisabled]}
//               onPress={handleRegister}
//               disabled={loading}
//               activeOpacity={0.8}
//             >
//               {loading
//                 ? <ActivityIndicator color="#fff" />
//                 : <Text style={styles.buttonText}>註冊</Text>
//               }
//             </TouchableOpacity>

//             <View style={styles.footer}>
//               <Text style={styles.footerText}>已有帳號？</Text>
//               <TouchableOpacity onPress={() => router.back()}>
//                 <Text style={styles.loginText}>返回登入</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//     width: width,
//     height: height,
//     backgroundColor: '#FFF8F0',
//   },
//   overlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(255, 248, 240, 0.45)',
//   },
//   container: {
//     flex: 1,
//   },
//   inner: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 28,
//   },
//   title: {
//     fontSize: 40,
//     fontWeight: '800',
//     color: '#1A1A1A',
//     letterSpacing: 2,
//     marginBottom: 8,
//     textShadowColor: 'rgba(255,255,255,0.8)',
//     textShadowOffset: { width: 0, height: 1 },
//     textShadowRadius: 4,
//   },
//   subtitle: {
//     fontSize: 14,
//     color: '#444',
//     letterSpacing: 0.5,
//     marginBottom: 32,
//     textAlign: 'center',
//   },
//   card: {
//     width: '100%',
//     backgroundColor: 'rgba(255, 255, 255, 0.75)',
//     borderRadius: 24,
//     padding: 24,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.1,
//     shadowRadius: 20,
//     elevation: 8,
//   },
//   inputContainer: {
//     backgroundColor: 'rgba(255, 255, 255, 0.8)',
//     borderRadius: 12,
//     marginBottom: 12,
//     borderWidth: 1.5,
//     borderColor: 'rgba(240, 240, 240, 0.8)',
//   },
//   inputContainerFocused: {
//     borderColor: '#FF6B35',
//     backgroundColor: '#fff',
//   },
//   input: {
//     padding: 16,
//     fontSize: 16,
//     color: '#1A1A1A',
//   },
//   button: {
//     backgroundColor: '#FF6B35',
//     padding: 17,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 4,
//     shadowColor: '#FF6B35',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.35,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   buttonDisabled: {
//     opacity: 0.7,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 17,
//     fontWeight: '700',
//     letterSpacing: 1,
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 18,
//     gap: 6,
//   },
//   footerText: {
//     fontSize: 15,
//     color: '#888',
//   },
//   loginText: {
//     fontSize: 15,
//     color: '#FF6B35',
//     fontWeight: '600',
//   },
// });

import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, Dimensions
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Mail, Lock, User, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import api from '@/utils/api';

const { width } = Dimensions.get('window');

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('提示', '請填寫所有欄位');
      return;
    }
    if (password.length < 6) {
      Alert.alert('提示', '密碼至少需要6個字元');
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/api/register', { name, email, password });
      const token = response.data.token;
      await AsyncStorage.setItem('token', token);
      router.replace('/(tabs)');
    } catch (error: any) {
      const errors = error.response?.data?.errors;
      if (errors?.email) {
        Alert.alert('失敗', '請輸入正確的Email格式');
      } else if (errors?.password) {
        Alert.alert('失敗', '密碼至少需要6個字元');
      } else {
        Alert.alert('失敗', error.response?.data?.message || '註冊失敗，請再試一次');
      }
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
          {/* 上半部裝飾區 */}
          <View style={styles.heroSection}>
            {/* 裝飾圓形 */}
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
            <View style={styles.decorCircle3} />

            {/* 文字 */}
            <View style={styles.heroContent}>
              <Text style={styles.brandName}>飯友</Text>
              <Text style={styles.heroTitle}>加入我們</Text>
              <Text style={styles.heroSubtitle}>跟朋友一起決定今天吃什麼</Text>
            </View>
          </View>

          {/* 表單卡片 */}
          <View style={styles.mainCard}>
            <View style={[
              styles.inputContainer,
              focusedInput === 'name' && styles.inputContainerFocused
            ]}>
              <User size={20} color={focusedInput === 'name' ? '#C4A882' : '#CCC'} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="暱稱"
                placeholderTextColor="#BBB"
                value={name}
                onChangeText={setName}
                onFocus={() => setFocusedInput('name')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>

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
                placeholder="密碼（至少6個字元）"
                placeholderTextColor="#BBB"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#C4A882', '#B89468']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.registerBtn, loading && { opacity: 0.7 }]}
              >
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <>
                      <Text style={styles.registerBtnText}>註冊</Text>
                      <ArrowRight size={20} color="#fff" />
                    </>
                }
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>已有帳號？</Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.loginLink}>返回登入</Text>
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
  heroSection: {
    width: '100%',
    height: 220,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  decorCircle1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(196, 168, 130, 0.15)',
    top: 10,
    left: 20,
  },
  decorCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(196, 168, 130, 0.1)',
    top: 40,
    right: 30,
  },
  decorCircle3: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(196, 168, 130, 0.12)',
    bottom: 20,
    right: 60,
  },
  heroContent: {
    alignItems: 'center',
    zIndex: 1,
  },
  brandName: {
    fontSize: 48,
    fontWeight: '800',
    color: '#3D2B1A',
    letterSpacing: 4,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#C4A882',
    marginBottom: 8,
    letterSpacing: 1,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#A89080',
    letterSpacing: 0.5,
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
  registerBtn: {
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
  registerBtnText: {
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
  loginLink: {
    color: '#C4A882',
    fontSize: 14,
    fontWeight: '700',
  },
});