import { StyleSheet, Text, View } from 'react-native';
import { colores } from '../theme/colores';

export default function Index() {
  return (
      <View style={styles.pantalla}>
        <Text style={styles.titulo}>Soda Marie®</Text>
        <Text style={styles.ahorro}>Ahorrás ₡6 100</Text>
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
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -2.9, // −6 % de 48
    color: colores.negro,
  },
  ahorro: {
    fontSize: 16,
    fontWeight: '600',
    color: colores.verdeAhorro,
  },
});