import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Index() {
  useEffect(() => {
    const reloj = setTimeout(() => router.replace('/bienvenida'), 1500);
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