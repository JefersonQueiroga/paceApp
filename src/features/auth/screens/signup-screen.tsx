import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { ChipGroup, type ChipOption } from '@/components/ui/chip-group';
import { TextField } from '@/components/ui/text-field';
import { FontFamily, Palette, Spacing } from '@/constants/theme';

type NivelCorrida = 'iniciante' | 'intermediario' | 'avancado';

const NIVEIS: readonly ChipOption<NivelCorrida>[] = [
  { value: 'iniciante', label: 'Iniciante' },
  { value: 'intermediario', label: 'Intermediário' },
  { value: 'avancado', label: 'Avançado' },
];

export default function SignupScreen() {
  const router = useRouter();
  const [nivel, setNivel] = useState<NivelCorrida>('iniciante');

  // back() é no-op quando a tela é aberta por deep link (sem pilha de navegação)
  const goToEntrar = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.topBar} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <Text style={styles.wordmark}>PACE</Text>
          <Text style={styles.headline}>Criar conta</Text>
          <Text style={styles.lede}>Comece sua jornada e conecte-se com a cultura da corrida.</Text>

          <View style={styles.form}>
            <TextField label="Nome completo" icon="person-outline" placeholder="Como quer ser chamado?" />
            <TextField
              label="E-mail"
              icon="mail-outline"
              placeholder="seu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <TextField
              label="Senha"
              icon="lock-closed-outline"
              placeholder="Mínimo de 8 caracteres"
              secureTextEntry
            />
            <TextField label="Cidade" icon="location-outline" placeholder="Onde você corre?" />

            <View style={styles.nivelSection}>
              <Text style={styles.nivelLabel}>Nível de corrida</Text>
              <ChipGroup options={NIVEIS} value={nivel} onChange={setNivel} />
            </View>
          </View>

          <Button
            label="Criar conta"
            icon="arrow-forward"
            // TODO: enviar cadastro quando o serviço (mock) de auth existir
            onPress={() => {}}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem uma conta? </Text>
            <Pressable accessibilityRole="link" onPress={goToEntrar} hitSlop={8}>
              <Text style={styles.footerLink}>Entrar</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.surface,
  },
  flex: {
    flex: 1,
  },
  topBar: {
    height: 6,
    backgroundColor: Palette.primaryDark,
  },
  content: {
    padding: Spacing.five,
    gap: Spacing.three,
  },
  wordmark: {
    fontFamily: FontFamily.heading,
    fontSize: 22,
    letterSpacing: 2,
    color: Palette.primaryDark,
  },
  headline: {
    fontFamily: FontFamily.heading,
    fontSize: 32,
    color: Palette.title,
  },
  lede: {
    fontFamily: FontFamily.body,
    fontSize: 16,
    lineHeight: 24,
    color: Palette.textSecondary,
  },
  form: {
    gap: Spacing.four,
    marginTop: Spacing.three,
    marginBottom: Spacing.five,
  },
  nivelSection: {
    gap: Spacing.two,
  },
  nivelLabel: {
    fontFamily: FontFamily.label,
    fontSize: 14,
    color: Palette.title,
    paddingLeft: Spacing.two,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.four,
  },
  footerText: {
    fontFamily: FontFamily.body,
    fontSize: 16,
    color: Palette.title,
  },
  footerLink: {
    fontFamily: FontFamily.label,
    fontSize: 16,
    color: Palette.primaryDark,
  },
});
