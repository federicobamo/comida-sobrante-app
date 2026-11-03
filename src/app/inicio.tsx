import { useLocalSearchParams} from "expo-router";
import {StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Inicio() {
    const {latitud, longitud} = useLocalSearchParams<{ latitud?: string; longitud?: string }>();
    const tieneUbicacion = latitud == undefined && longitud == undefined;

    return (
        <SafeAreaView style = {styles.pantalla}>
            <View style = {styles.centro}>
                <Text style={styles.titulo}>Descubrir</Text>
                <Text style={styles.texto}>
                {tieneUbicacion
                    ? 'Tu ubicación: ' + latitud + ', ' + longitud
                    : 'Sin ubicación. Después vas a poder escribir tu zona.'}
                </Text>
            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        padding: 20,
    },
    centro: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },

    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 32,
        letterSpacing: -1.9,
        color: colores.negro,
    },
    texto: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        textAlign: 'center',
    },
});
