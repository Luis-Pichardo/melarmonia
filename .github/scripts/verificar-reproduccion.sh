#!/usr/bin/env bash
# Instala el APK en el emulador, copia tres canciones, las toca una tras otra
# y comprueba cuántos reproductores de audio quedan sonando (debe ser 1).
set -uo pipefail
PKG=com.luispichardo.melarmonia.prueba

contar_sonando() {
  adb shell dumpsys audio > audio.txt
  # Sección "players": un AudioPlaybackConfiguration por reproductor.
  awk '/  players:/{p=1;next} p&&/^  [a-zA-Z]/{p=0} p' audio.txt | grep "u/pid:" | grep -i "$1" > players.txt || true
  grep -c "state:started" players.txt || true
}

adb install -r Melarmonia-prueba.apk
UID_APP=$(adb shell dumpsys package $PKG | grep -m1 "userId=" | sed 's/.*userId=\([0-9]*\).*/\1/')
echo "UID de la app: $UID_APP"

adb shell mkdir -p /sdcard/Music/Pruebas
adb push tono-*.mp3 /sdcard/Music/Pruebas/
adb shell content call --uri content://media --method scan_volume --arg external_primary || true
sleep 8
adb shell content query --uri content://media/external/audio/media --projection title:_data | head -5

adb shell pm grant $PKG android.permission.READ_MEDIA_AUDIO
adb shell pm grant $PKG android.permission.POST_NOTIFICATIONS || true
adb logcat -c

fallo=0
maestro test .github/maestro/reproduccion.yaml || fallo=1
sleep 4
n1=$(contar_sonando "$UID_APP")
echo "=== Tras toques espaciados: reproductores sonando = $n1"
cat players.txt

maestro test .github/maestro/reproduccion-rapida.yaml || fallo=1
sleep 4
n2=$(contar_sonando "$UID_APP")
echo "=== Tras toques rápidos: reproductores sonando = $n2"
cat players.txt

echo "=== Sesiones multimedia"
adb shell dumpsys media_session | grep -E "package=|state=" | head -20
echo "=== Registro de la app (JS)"
adb logcat -d -s ReactNativeJS:V | tail -40
echo "=== Errores"
adb logcat -d '*:E' | grep -i -E "melarmonia|expo|audio|exoplayer" | tail -30

mkdir -p resultados && cp -r ~/.maestro/tests resultados/ 2>/dev/null || true
cp audio.txt resultados/ 2>/dev/null || true

if [ "$fallo" -ne 0 ]; then echo "FALLO: Maestro no pudo completar los toques"; exit 1; fi
if [ "${n1:-0}" -ne 1 ] || [ "${n2:-0}" -ne 1 ]; then
  echo "FALLO: debe sonar exactamente 1 reproductor (espaciados=$n1, rápidos=$n2)"
  exit 1
fi
echo "OK: solo suena una canción"
