import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { obtenerYo } from '../api/auth';
import { borrarToken, leerToken } from '../api/sesion';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
async function haySesion(): Promise<boolean> {
  const token = await leerToken();
  if (token === null) {
    return false;
  }
  try {
    const usuario = await obtenerYo(token);
    if (usuario === null) {
      await borrarToken();
      return false;
    }
    return true;
  } catch {
    return true;
// Sin conexión: lo dejamos entrar; Inicio ya muestra su propio error.
  }
}

export default function Index() {
  useEffect(() => {
    async function decidir() {
      if (await haySesion()) {
        router.replace('/inicio');
      } else {
        router.replace('/bienvenida');
      }
    }
    const reloj = setTimeout(decidir, 1500);
    return () => clearTimeout(reloj);
  }, []);
  return (
      <View style={styles.pantalla}>
        <Text style={styles.marca}>[NOMBRE]</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.blanco,
    justifyContent: 'center',
    alignItems: 'center',
  },
  marca: {
    fontFamily: fuentes.titulo,
    fontSize: 48,
    letterSpacing: -2.9, // −6 %
    color: colores.negro,
  },
});
