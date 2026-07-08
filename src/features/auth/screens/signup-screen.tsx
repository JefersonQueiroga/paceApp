import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Button, Input, Label, TagGroup, TextField } from 'heroui-native';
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

import { FontFamily, Palette, Spacing } from '@/constants/theme';

type NivelCorrida = 'iniciante' | 'intermediario' | 'avancado';

const NIVEIS: readonly { value: NivelCorrida; label: string }[] = [
  { value: 'iniciante', label: 'Iniciante' },
  { value: 'intermediario', label: 'Intermediário' },
  { value: 'avancado', label: 'Avançado' },
];

type IconName = keyof typeof Ionicons.glyphMap;

function IconTextField(props: {
  label: string;
  icon: IconName;
  placeholder: string;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
  autoComplete?: 'email';
  secureTextEntry?: boolean;
}) {
  return (
    <TextField>
      <Label>{props.label}</Label>
      <View style={styles.inputRow}>
        <Ionicons
          name={props.icon}
          size={20}
          color={Palette.textSecondary}
          style={styles.inputIcon}
          pointerEvents="none"
        />
        <Input
          placeholder={props.placeholder}
          keyboardType={props.keyboardType}
          autoCapitalize={props.autoCapitalize}
          autoComplete={props.autoComplete}
          secureTextEntry={props.secureTextEntry}
          style={styles.inputWithIconPad}
        />
      </View>
    </TextField>
  );
}

export default function SignupScreen() {
  const router = useRouter();
  const [nivel, setNivel] = useState<Set<NivelCorrida>>(new Set(['iniciante']));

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
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.wordmark}>PACE</Text>
          <Text style={styles.headline}>Criar conta</Text>
          <Text style={styles.lede}>Comece sua jornada e conecte-se com a cultura da corrida.</Text>

          <View style={styles.form}>
            <IconTextField
              label="Nome completo"
              icon="person-outline"
              placeholder="Como quer ser chamado?"
            />
            <IconTextField
              label="E-mail"
              icon="mail-outline"
              placeholder="seu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <IconTextField
              label="Senha"
              icon="lock-closed-outline"
              placeholder="Mínimo de 8 caracteres"
              secureTextEntry
            />
            <IconTextField label="Cidade" icon="location-outline" placeholder="Onde você corre?" />

            <View style={styles.nivelSection}>
              <Label>Nível de corrida</Label>
              <TagGroup
                selectionMode="single"
                selectedKeys={nivel}
                onSelectionChange={(keys) => {
                  const [first] = Array.from(keys) as NivelCorrida[];
                  if (first) setNivel(new Set([first]));
                }}
              >
                <TagGroup.List>
                  {NIVEIS.map((opt) => (
                    <TagGroup.Item key={opt.value} id={opt.value}>
                      {opt.label}
                    </TagGroup.Item>
                  ))}
                </TagGroup.List>
              </TagGroup>
            </View>
          </View>

          <Button
            variant="primary"
            size="lg"
            // TODO: enviar cadastro quando o serviço (mock) de auth existir
            onPress={() => {}}
          >
            Criar conta
          </Button>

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
  inputRow: {
    position: 'relative',
    width: '100%',
    justifyContent: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 14,
    zIndex: 1,
  },
  inputWithIconPad: {
    paddingLeft: 40,
  },
  nivelSection: {
    gap: Spacing.two,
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
