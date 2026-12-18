import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { obtenerYo } from '../api/auth';
import { borrarToken, leerToken } from '../api/sesion';
import { LogoFilo } from '../components/LogoFilo';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

function esperar(ms: number) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

async function haySesion(): Promise<boolean> {
  const token = await leerToken();
  if (!token) return false;

  try {
    const usuario = await obtenerYo(token);
    if (!usuario) {
      await borrarToken();
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

export default function Index() {
  const opacidad = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacidad, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    async function arrancar() {
      const [sesion] = await Promise.all([haySesion(), esperar(1500)]);
      router.replace(sesion ? '/inicio' : '/bienvenida');
    }
    arrancar();
  }, []);

  return (
      <View style={styles.pantalla}>
        <StatusBar style="light" />

        <Animated.View style={{ opacity: opacidad }}>
          <LogoFilo tamano={96} />
        </Animated.View>

        <Text style={styles.lema}>RESCATÁ COMIDA · AHORRÁ HASTA 60%</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.rojoMarca,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lema: {
    position: 'absolute',
    bottom: 48,
    fontFamily: fuentes.textoBold,
    fontSize: 11,
    letterSpacing: 1,
    color: colores.blanco,
  },
});
