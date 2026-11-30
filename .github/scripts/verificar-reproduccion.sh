#!/usr/bin/env bash
# Instala el APK en el emulador, copia tres canciones, las toca una tras otra
# y comprueba que solo queda sonando un reproductor y que es la última canción tocada.
set -uo pipefail
PKG=com.luispichardo.melarmonia.prueba

adb install -r Melarmonia-prueba.apk
UID_APP=$(adb shell pm list packages -U "$PKG" | tr -d '\r' | sed -n 's/.*uid:\([0-9]*\).*/\1/p' | head -1)
echo "UID de la app: $UID_APP"
if [ -z "$UID_APP" ]; then echo "FALLO: no se encontró el UID de la app"; exit 1; fi

# Reproductores de audio de la app que están sonando (dumpsys audio → AudioPlaybackConfiguration).
contar_sonando() {
  adb shell dumpsys audio | tr -d '\r' > audio.txt
  grep "AudioPlaybackConfiguration" audio.txt | grep "u/pid:$UID_APP/" | sort -u > players.txt || true
  echo "--- Reproductores de la app:" >&2
  sed 's/ attr:.*//' players.txt >&2
  grep -c "state:started" players.txt || true
}

# Título de la canción que la sesión multimedia de la app dice que suena.
titulo_sonando() {
  adb shell dumpsys media_session | tr -d '\r' > sesiones.txt
  awk -v pkg="$PKG" '$0 ~ "package="pkg {p=1} p && /metadata:/ {print; exit}' sesiones.txt
}

adb shell mkdir -p /sdcard/Music/Pruebas
adb push tono-*.mp3 /sdcard/Music/Pruebas/
for f in zeta-*.mp3; do adb push "$f" /sdcard/Music/Pruebas/ >/dev/null 2>&1 || true; done
echo "Canciones copiadas: $(adb shell ls /sdcard/Music/Pruebas | wc -l)"
adb shell content call --uri content://media --method scan_volume --arg external_primary || true
sleep 8
adb shell pm grant "$PKG" android.permission.READ_MEDIA_AUDIO
adb shell pm grant "$PKG" android.permission.POST_NOTIFICATIONS || true
adb logcat -c

fallo=0
maestro test .github/maestro/reproduccion.yaml || fallo=1
sleep 4
n1=$(contar_sonando)
t1=$(titulo_sonando)
echo "=== Tras toques espaciados (Uno → Dos → Tres): sonando = $n1 · $t1"

maestro test .github/maestro/reproduccion-rapida.yaml || fallo=1
sleep 4
n2=$(contar_sonando)
t2=$(titulo_sonando)
echo "=== Tras toques rápidos (Uno → Dos → Tres → Uno): sonando = $n2 · $t2"

echo "=== Errores de la app"
adb logcat -d '*:E' | grep -i -E "ReactNativeJS|expo\.modules\.audio|ExoPlayer" | tail -20

mkdir -p resultados && cp -r ~/.maestro/tests resultados/ 2>/dev/null || true
cp audio.txt sesiones.txt resultados/ 2>/dev/null || true

ok=1
[ "$fallo" -eq 0 ] || { echo "FALLO: Maestro no pudo completar los toques"; ok=0; }
[ "${n1:-0}" -eq 1 ] || { echo "FALLO: tras toques espaciados suenan $n1 reproductores (debe ser 1)"; ok=0; }
[ "${n2:-0}" -eq 1 ] || { echo "FALLO: tras toques rápidos suenan $n2 reproductores (debe ser 1)"; ok=0; }
echo "$t1" | grep -q "Tono Tres" || { echo "FALLO: tras los toques espaciados no suena «Tono Tres»"; ok=0; }
echo "$t2" | grep -q "Tono Uno" || { echo "FALLO: tras los toques rápidos no suena «Tono Uno»"; ok=0; }
[ "$ok" -eq 1 ] || exit 1
echo "OK: solo suena una canción y es la última que se tocó"
