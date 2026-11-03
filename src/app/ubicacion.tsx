import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Ubicacion() {
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');

    async function activarUbicacion() {
        setCargando(true);
        setError('');
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setError('Sin permiso no podemos mostrarte comercios cerca. Podés activarlo después en Ajustes.');
                return;
            }
            const tiempoAgotado = new Promise<never>((_, rechazar) =>
                setTimeout(() => rechazar(new Error('Tiempo agotado')), 10000),
            );
            const posicion = await Promise.race([
                Location.getCurrentPositionAsync(),
                tiempoAgotado,
            ]);

            router.replace({
                pathname: '/inicio',
                params: {
                    latitud: String(posicion.coords.latitude),
                    longitud: String(posicion.coords.longitude),
                },
            });
        } catch {
            setError('No pudimos obtener tu ubicación. Probá de nuevo.');
        } finally {
            setCargando(false);
        }
    }

    function ahoraNo() {
        router.replace('/inicio');
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.centro}>
                <View style={styles.circulo}>
                    <Ionicons name="location-outline" size={56} color={colores.blanco} />
                </View>
                <Text style={styles.titulo}>Encontrá bolsas cerca de vos</Text>
                <Text style={styles.texto}>
                    Activá tu ubicación para ver qué comercios tienen comida para rescatar y a qué distancia están.
                </Text>
                {error !== '' && <Text style={styles.error}>{error}</Text>}
            </View>

            <View style={styles.pie}>
                <Boton
                    texto={cargando ? 'Buscando tu ubicación…' : 'Activar ubicación'}
                    variante="rojo"
                    onPress={activarUbicacion}
                    deshabilitado={cargando}
                />
                <Pressable onPress={ahoraNo}>
                    <Text style={styles.enlace}>Ahora no</Text>
                </Pressable>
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
    centro: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    circulo: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 30,
        lineHeight: 34,
        letterSpacing: -1.8,
        color: colores.negro,
        textAlign: 'center',
    },
    texto: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        textAlign: 'center',
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
        textAlign: 'center',
        marginTop: 8,
    },
    pie: {
        gap: 10,
        paddingBottom: 16,
    },
    enlace: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.negro,
        textAlign: 'center',
        textDecorationLine: 'underline',
        paddingVertical: 8,
    },
});