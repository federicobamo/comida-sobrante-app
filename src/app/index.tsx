import { StyleSheet, Text, View } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Index() {
  return (
      <View style={styles.pantalla}>
        <Text style={styles.titulo}>[NOMBRE] </Text>
      </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.blanco,
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontFamily: fuentes.titulo,
    fontSize: 48,
    letterSpacing: -2.9, // −6 % de 48
    color: colores.negro,
  },
  ahorro: {
    fontFamily: fuentes.textoSemi,
    fontSize: 16,
    color: colores.verdeAhorro,
  },
  frase: {
    fontFamily: fuentes.textoSemi,
    fontSize: 16,
    color: colores.negro,
    marginTop: 8,
  },
});