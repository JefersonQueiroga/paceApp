import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage é o padrão da comunidade e funciona no Expo Go.
// Quando o app crescer e a performance importar, trocar por react-native-mmkv
// (só este arquivo muda; o resto do código continua igual).
export const storage = AsyncStorage;
