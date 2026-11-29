import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { IconButton } from '@/components/IconButton';
import { Artwork } from '@/components/library/Artwork';
import { PlayerControls } from '@/components/player/PlayerControls';
import { SeekBar } from '@/components/player/SeekBar';
import { backgroundTone, useArtworkColor } from '@/player/artworkColor';
import { next, previous, stopPlayback, usePlayer } from '@/player/player';
import { useIsFavorite, usePlaylists } from '@/store/playlists';
import { openSongMenu } from '@/store/songMenu';
import { radius, spacing, useTheme } from '@/theme';

const SWIPE_TRACK_THRESHOLD = 80;
const SWIPE_CLOSE_THRESHOLD = 140;

/**
 * Reproductor completo (pantallas y flujos, 3.2).
 * Deslizar la carátula a los lados cambia de canción; deslizar hacia abajo lo cierra.
 */
export default function ReproductorScreen() {
  const { colors, mode } = useTheme();
  const { width } = useWindowDimensions();
  const current = usePlayer((s) => s.current);
  const sourceLabel = usePlayer((s) => s.sourceLabel);
  const isFavorite = useIsFavorite(current?.id);
  const artworkColor = useArtworkColor(current?.artworkPath);
  const topColor = artworkColor ? backgroundTone(artworkColor, mode) : colors.primaryDark;
  const toggleFavorite = usePlaylists((s) => s.toggleFavorite);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const pan = usePanGesture({
    runOnJS: true,
    minDistance: 12,
    onUpdate: (e) => {
      if (Math.abs(e.translationX) > Math.abs(e.translationY)) {
        translateX.value = e.translationX;
        translateY.value = 0;
      } else if (e.translationY > 0) {
        translateY.value = e.translationY;
        translateX.value = 0;
      }
    },
    onDeactivate: (e) => {
      const horizontal = Math.abs(e.translationX) > Math.abs(e.translationY);
      if (horizontal && e.translationX < -SWIPE_TRACK_THRESHOLD) next();
      else if (horizontal && e.translationX > SWIPE_TRACK_THRESHOLD) previous();
      else if (!horizontal && e.translationY > SWIPE_CLOSE_THRESHOLD) {
        translateY.value = withTiming(800, { duration: 200 });
        close();
        return;
      }
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    },
  });

  const screenStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: interpolate(translateY.value, [0, 400], [1, 0.6], 'clamp'),
  }));
  const artworkStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: `${interpolate(translateX.value, [-200, 0, 200], [-4, 0, 4], 'clamp')}deg` },
    ],
  }));

  if (!current) return <Redirect href="/" />;

  const artworkSize = Math.min(width * 0.85, 420);

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.flex, screenStyle]}>
        <LinearGradient
          colors={[topColor, colors.primaryDark, colors.background]}
          locations={[0, 0.35, mode === 'dark' ? 0.8 : 0.65]}
          style={styles.flex}>
          <SafeAreaView style={styles.safe}>
            <View style={styles.topBar}>
              <IconButton
                icon="keyboard-arrow-down"
                label="Cerrar reproductor"
                onPress={close}
                size={32}
                color="#FFFFFF"
              />
              <View style={styles.source}>
                <AppText variant="caption" style={styles.sourceCaption}>
                  REPRODUCIENDO DESDE
                </AppText>
                <AppText variant="bodySmall" numberOfLines={1} style={styles.sourceLabel}>
                  {sourceLabel || 'Tu biblioteca'}
                </AppText>
              </View>
              <IconButton
                icon="more-vert"
                label="Más opciones"
                onPress={() => openSongMenu(current)}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.artworkWrap}>
              <Animated.View style={artworkStyle}>
                <Artwork
                  uri={current.artworkPath}
                  size={artworkSize}
                  radius={radius.lg}
                  style={styles.artworkShadow}
                />
              </Animated.View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.info}>
                <AppText variant="display" numberOfLines={2}>
                  {current.title}
                </AppText>
                <AppText variant="body" tone="secondary" numberOfLines={1}>
                  {current.artist}
                </AppText>
              </View>
              <Pressable
                onPress={() => toggleFavorite(current)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                accessibilityState={{ selected: isFavorite }}
                style={styles.heart}>
                <MaterialIcons
                  name={isFavorite ? 'favorite' : 'favorite-border'}
                  size={30}
                  color={isFavorite ? colors.favorite : colors.textSecondary}
                />
              </Pressable>
            </View>

            <SeekBar />
            <PlayerControls />
            <View style={styles.bottomRow}>
              <IconButton
                icon="stop-circle"
                label="Detener la música y vaciar la cola"
                onPress={() => {
                  close();
                  stopPlayback();
                }}
              />
              <IconButton
                icon="queue-music"
                label="Ver la cola"
                onPress={() => router.push('/cola')}
              />
            </View>
          </SafeAreaView>
        </LinearGradient>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: spacing.lg, paddingBottom: spacing.md, gap: spacing.md },
  topBar: { flexDirection: 'row', alignItems: 'center', marginHorizontal: -spacing.sm },
  source: { flex: 1, alignItems: 'center' },
  sourceCaption: { color: '#FFFFFF', opacity: 0.75, letterSpacing: 1, fontSize: 10 },
  sourceLabel: { color: '#FFFFFF', fontFamily: 'Inter_500Medium' },
  artworkWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  artworkShadow: { elevation: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  info: { flex: 1, gap: spacing.xxs },
  heart: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -spacing.xs },
});
