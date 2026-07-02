import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { FontFamily, Palette, Spacing } from '@/constants/theme';

/** Gradiente que evoca o pôr do sol da foto do protótipo (substituir por imagem real depois). */
const SUNSET_GRADIENT = ['#FFC58F', '#FF8A4C', '#B4451F', '#3B1508'] as const;

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient colors={SUNSET_GRADIENT} style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logoCircle}>
          <MaterialCommunityIcons name="run-fast" size={44} color={Palette.onPrimary} />
        </View>
        <Text style={styles.title}>Pace</Text>
        <Text style={styles.subtitle}>Corra junto</Text>
      </View>

      <View style={[styles.actions, { paddingBottom: insets.bottom + Spacing.five }]}>
        <Button label="Criar conta" onPress={() => router.push('/cadastro')} />
        <Button
          label="Entrar"
          variant="outline-light"
          // TODO: apontar para a tela de login quando ela existir
          onPress={() => router.push('/cadastro')}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  brand: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  title: {
    fontFamily: FontFamily.heading,
    fontSize: 56,
    color: Palette.onPrimary,
  },
  subtitle: {
    fontFamily: FontFamily.body,
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  actions: {
    paddingHorizontal: Spacing.five,
    gap: Spacing.three,
  },
});
