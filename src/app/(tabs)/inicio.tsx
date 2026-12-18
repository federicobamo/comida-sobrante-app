import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { obtenerPublicacionesHoy, type Publicacion } from '../../api/publicaciones';
import { Boton } from '../../components/Boton';
import { LogoFilo } from '../../components/LogoFilo';
import { TarjetaBolsa } from '../../components/TarjetaBolsa';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';

export default function Inicio() {
    const { latitud } = useLocalSearchParams<{ latitud?: string }>();
    const [publicaciones, setPublicaciones] = useState<Publicacion[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    async function cargar() {
        setCargando(true);
        setError('');
        try {
            const datos = await obtenerPublicacionesHoy();
            setPublicaciones(datos);
        } catch {
            setError('No pudimos cargar las bolsas. Revisá tu conexión.');
        } finally {
            setCargando(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            cargar();
        }, []),
    );

    function dibujarContenido() {
        if (cargando) {
            return (
                <View style={styles.estado}>
                    <ActivityIndicator color={colores.rojoMarca} />
                    <Text style={styles.textoEstado}>Buscando bolsas…</Text>
                </View>
            );
        }
        if (error !== '') {
            return (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>{error}</Text>
                    <Boton texto="Reintentar" variante="negro" onPress={cargar} />
                </View>
            );
        }
        if (publicaciones.length === 0) {
            return (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>Hoy no hay bolsas disponibles. Volvé más tarde.</Text>
                </View>
            );
        }
        return (
            <FlatList
                style={styles.carrusel}
                contentContainerStyle={styles.lista}
                data={publicaciones}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => <TarjetaBolsa publicacion={item} />}
                horizontal
                showsHorizontalScrollIndicator={false}
            />
        );
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={['top']}>
            <View style={styles.barraSuperior}>
                <LogoFilo tamano={30} color={colores.rojoMarca} />
                <View style={styles.ubicacion}>
                    <Ionicons name="location-outline" size={16} color={colores.negro} />
                    <Text style={styles.textoUbicacion}>{latitud ? 'Tu ubicación' : 'Elegí tu zona'}</Text>
                </View>
            </View>

            <View style={styles.buscador}>
                <Ionicons name="search" size={20} color={colores.grisTexto} />
                <Text style={styles.textoBuscador}>¿Qué querés comer hoy?</Text>
            </View>

            <View style={styles.encabezado}>
                <Text style={styles.seccion}>Cerca de vos</Text>
                {!cargando && error === '' && (
                    <Text style={styles.cantidad}>
                        {publicaciones.length} {publicaciones.length === 1 ? 'bolsa' : 'bolsas'} hoy
                    </Text>
                )}
            </View>

            {dibujarContenido()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
    },
    barraSuperior: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    ubicacion: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colores.grisClaro,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    textoUbicacion: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
    },
    buscador: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 16,
        marginTop: 16,
    },
    textoBuscador: {
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.grisTexto,
    },
    encabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginTop: 28,
        marginBottom: 12,
    },
    seccion: {
        fontFamily: fuentes.titulo,
        fontSize: 24,
        letterSpacing: -1,
        color: colores.negro,
    },
    cantidad: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
    },
    estado: {
        paddingVertical: 40,
        gap: 16,
    },
    textoEstado: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        textAlign: 'center',
    },
    carrusel: {
        flexGrow: 0,
    },
    lista: {
        gap: 14,
    },
});
