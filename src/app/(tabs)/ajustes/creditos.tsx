import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Constants from 'expo-constants';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { DetailHeader } from '@/components/DetailHeader';
import { radius, sizes, spacing, useTheme } from '@/theme';

const DEVELOPER = 'Luis Pichardo';
const DEVELOPER_URL = 'https://github.com/Luis-Pichardo';
const PROJECT_URL = 'https://github.com/Luis-Pichardo/melarmonia';
const YEAR = 2026;

/** Software de código abierto que usa Melarmonía (se muestra en letra pequeña al final). */
const LIBRARIES: { name: string; license: string; url: string }[] = [
  { name: 'React Native', license: 'MIT', url: 'https://github.com/facebook/react-native' },
  {
    name: 'Expo (expo-audio, expo-media-library, expo-sqlite…)',
    license: 'MIT',
    url: 'https://github.com/expo/expo',
  },
  { name: 'Expo Router', license: 'MIT', url: 'https://github.com/expo/expo' },
  {
    name: 'React Native Reanimated',
    license: 'MIT',
    url: 'https://github.com/software-mansion/react-native-reanimated',
  },
  {
    name: 'React Native Gesture Handler',
    license: 'MIT',
    url: 'https://github.com/software-mansion/react-native-gesture-handler',
  },
  { name: 'FlashList', license: 'MIT', url: 'https://github.com/Shopify/flash-list' },
  {
    name: 'React Native MMKV',
    license: 'MIT',
    url: 'https://github.com/mrousavy/react-native-mmkv',
  },
  {
    name: 'React Native Metadata Retriever',
    license: 'MIT',
    url: 'https://github.com/MissingCore/react-native-metadata-retriever',
  },
  {
    name: 'React Native Reorderable List',
    license: 'MIT',
    url: 'https://github.com/omahili/react-native-reorderable-list',
  },
  {
    name: 'React Native Slider',
    license: 'MIT',
    url: 'https://github.com/callstack/react-native-slider',
  },
  { name: 'AndroidX Media3', license: 'Apache 2.0', url: 'https://github.com/androidx/media' },
  { name: 'Zustand', license: 'MIT', url: 'https://github.com/pmndrs/zustand' },
  { name: 'pako', license: 'MIT', url: 'https://github.com/nodeca/pako' },
  {
    name: 'Material Icons',
    license: 'Apache 2.0',
    url: 'https://github.com/google/material-design-icons',
  },
  {
    name: 'Poppins',
    license: 'SIL Open Font License 1.1',
    url: 'https://fonts.google.com/specimen/Poppins',
  },
  {
    name: 'Inter',
    license: 'SIL Open Font License 1.1',
    url: 'https://fonts.google.com/specimen/Inter',
  },
];

/**
 * Créditos: quién hizo Melarmonía (lo importante, bien visible) y, al final y en letra
 * pequeña, las licencias del software de código abierto que usa.
 */
export default function CreditosScreen() {
  const { colors } = useTheme();
  const version = Constants.expoConfig?.version ?? '';

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
      <DetailHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <LinearGradient
            colors={[colors.primaryDark, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logo}>
            <Image
              source={require('@/assets/images/logo-mark.png')}
              style={styles.logoImage}
              contentFit="contain"
              accessibilityLabel="Logo de Melarmonía"
            />
          </LinearGradient>
          <AppText variant="display" style={styles.center}>
            Melarmonía
          </AppText>
          <AppText variant="bodySmall" tone="secondary" style={styles.center}>
            Melodía + Armonía{version ? ` · Versión ${version}` : ''}
          </AppText>
        </View>

        <View
          style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.accent }]}>
          <AppText variant="caption" tone="accent" style={styles.cardLabel}>
            DESARROLLADA POR
          </AppText>
          <AppText variant="h1" style={styles.center}>
            {DEVELOPER}
          </AppText>
          <AppText variant="body" tone="secondary" style={styles.center}>
            Desarrollador de software
          </AppText>
          <View style={styles.place}>
            <MaterialIcons name="place" size={18} color={colors.accent} />
            <AppText variant="bodySmall" tone="secondary">
              San Pedro de Macorís, República Dominicana
            </AppText>
          </View>
        </View>

        <AppText variant="body" style={[styles.center, styles.story]}>
          Melarmonía fue diseñada y desarrollada en San Pedro de Macorís, República Dominicana, por
          el desarrollador de software {DEVELOPER}, con una idea sencilla: escuchar tu música sin
          anuncios, sin cuentas y sin interrupciones.
        </AppText>

        <AppText variant="bodySmall" tone="secondary" style={styles.center}>
          Idea, diseño, desarrollo y documentación: {DEVELOPER}.
        </AppText>

        <View style={styles.links}>
          <LinkButton icon="person" label={`${DEVELOPER} en GitHub`} url={DEVELOPER_URL} />
          <LinkButton icon="code" label="Código de Melarmonía" url={PROJECT_URL} />
        </View>

        <AppText variant="caption" tone="secondary" style={styles.center}>
          © {YEAR} {DEVELOPER}.
        </AppText>

        <View style={[styles.divider, { backgroundColor: colors.divider }]} />

        <AppText variant="caption" tone="secondary" style={styles.smallTitle}>
          Software de código abierto
        </AppText>
        <AppText variant="caption" tone="secondary" style={styles.small}>
          Melarmonía usa estas herramientas de código abierto. Gracias a quienes las crean y
          mantienen.
        </AppText>
        {LIBRARIES.map((lib) => (
          <Pressable
            key={lib.name}
            onPress={() => Linking.openURL(lib.url)}
            accessibilityRole="link"
            accessibilityLabel={`${lib.name}, licencia ${lib.license}`}
            hitSlop={4}>
            <AppText variant="caption" tone="secondary" style={styles.small}>
              {lib.name} · {lib.license}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function LinkButton({
  icon,
  label,
  url,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  url: string;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      accessibilityRole="link"
      style={({ pressed }) => [
        styles.linkButton,
        { backgroundColor: colors.surfaceVariant, opacity: pressed ? 0.7 : 1 },
      ]}>
      <MaterialIcons name={icon} size={sizes.icon} color={colors.accent} />
      <AppText variant="bodySmall" style={styles.flex}>
        {label}
      </AppText>
      <MaterialIcons name="open-in-new" size={18} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  content: { paddingHorizontal: sizes.screenPadding, paddingBottom: spacing.xxl, gap: spacing.md },
  hero: { alignItems: 'center', gap: spacing.xxs },
  logo: {
    width: 104,
    height: 104,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  logoImage: { width: 84, height: 84 },
  center: { textAlign: 'center' },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xxs,
  },
  cardLabel: { letterSpacing: 1.2, marginBottom: spacing.xxs },
  place: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, marginTop: spacing.xs },
  story: { lineHeight: 24 },
  links: { gap: spacing.xs },
  linkButton: {
    minHeight: sizes.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: spacing.sm },
  smallTitle: { fontFamily: 'Inter_500Medium' },
  small: { fontSize: 11, lineHeight: 16 },
});
