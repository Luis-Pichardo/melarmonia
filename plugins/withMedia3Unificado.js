/**
 * Unifica Media3 en una sola versión.
 *
 * `@missingcore/react-native-metadata-retriever` trae su propia copia de Media3
 * (`com.github.MissingCore.media:*:1.9.3-MissingCore.1`), y `expo-audio` usa la oficial
 * (`androidx.media3:*:1.9.3`). Juntas repiten las mismas clases y la compilación falla
 * ("Duplicate class androidx.media3..."). La librería solo usa funciones estándar de Media3,
 * así que se redirige su copia a la versión oficial que ya usa expo-audio.
 *
 * Si se actualiza expo-audio, revisa que MEDIA3_VERSION coincida con la suya.
 */
const { withProjectBuildGradle } = require('expo/config-plugins');

const MEDIA3_VERSION = '1.9.3';
const MARK = '// melarmonia: media3 unificado';

module.exports = function withMedia3Unificado(config) {
  return withProjectBuildGradle(config, (mod) => {
    if (!mod.modResults.contents.includes(MARK)) {
      mod.modResults.contents += `
${MARK}
allprojects {
  configurations.all {
    resolutionStrategy.eachDependency { details ->
      if (details.requested.group == 'com.github.MissingCore.media') {
        details.useTarget("androidx.media3:\${details.requested.name}:${MEDIA3_VERSION}")
        details.because('Una sola versión de Media3 (la de expo-audio)')
      }
    }
  }
}
`;
    }
    return mod;
  });
};
