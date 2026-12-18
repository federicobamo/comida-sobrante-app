import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../../components/Boton';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';

export default function Favoritos() {
    return (
        <SafeAreaView style={styles.pantalla} edges={['top']}>
            <Text style={styles.titulo}>Favoritos</Text>

            <View style={styles.vacio}>
                <View style={styles.circulo}>
                    <Ionicons name="heart-outline" size={36} color={colores.rojoMarca} />
                </View>
                <Text style={styles.textoVacio}>Todavía no tenés favoritos</Text>
                <Text style={styles.ayuda}>
                    Pronto vas a poder guardar tus negocios preferidos para encontrarlos rápido.
                </Text>
                <Boton texto="Ver bolsas de hoy" variante="rojo" onPress={() => router.navigate('/inicio')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.7, // −6 %
        color: colores.negro,
        marginTop: 8,
    },
    vacio: {
        flex: 1,
        justifyContent: 'center',
        gap: 12,
        paddingBottom: 40,
    },
    circulo: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colores.grisClaro,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
    },
    textoVacio: {
        fontFamily: fuentes.titulo,
        fontSize: 22,
        color: colores.negro,
        textAlign: 'center',
    },
    ayuda: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        textAlign: 'center',
        marginBottom: 8,
    },
});
