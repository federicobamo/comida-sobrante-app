import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { obtenerPublicacion, type Publicacion } from '../../api/publicaciones';
import { reservar } from '../../api/reservas';
import { Boton } from '../../components/Boton';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';
import { formatearColones, formatearHora } from '../../utils/formato';

export default function DetalleBolsa() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [publicacion, setPublicacion] = useState<Publicacion | null>(null);
    const [error, setError] = useState('');
    const [reservando, setReservando] = useState(false);

    useEffect(() => {
        async function cargar() {
            try {
                setPublicacion(await obtenerPublicacion(id));
            } catch (e) {
                setError(e instanceof Error ? e.message : 'No pudimos cargar esta bolsa.');
            }
        }
        cargar();
    }, [id]);

    async function reservarBolsa() {
        if (publicacion === null) {
            return;
        }
        setReservando(true);
        setError('');
        try {
            const reserva = await reservar(publicacion.id);
            router.replace({
                pathname: '/reserva-confirmada',
                params: {
                    codigo: reserva.codigo_retiro,
                    negocio: reserva.negocio,
                    retiroInicio: reserva.retiro_inicio,
                    retiroFin: reserva.retiro_fin,
                    ahorro: String(reserva.valor_original - reserva.precio),
                },
            });
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No pudimos reservar. Intentá de nuevo.');
        } finally {
            setReservando(false);
        }
    }

    if (publicacion === null) {
        return (
            <SafeAreaView style={styles.centro}>
                {error === '' ? (
                    <ActivityIndicator size="large" color={colores.rojoMarca} />
                ) : (
                    <>
                        <Text style={styles.mensaje}>{error}</Text>
                        <Boton texto="Volver" variante="negro" onPress={() => router.back()} />
                    </>
                )}
            </SafeAreaView>
        );
    }

    const agotada = publicacion.cantidad_disponible === 0;
    const quedan = publicacion.cantidad_disponible;

    return (
        <SafeAreaView style={styles.pantalla}>
            <Pressable style={styles.cerrar} onPress={() => router.back()}>
                <Ionicons name="close" size={28} color={colores.negro} />
            </Pressable>

            <View style={styles.foto}>
                <Text style={styles.textoFoto}>{publicacion.bolsa}</Text>
                <Text style={styles.quedan}>{quedan === 1 ? 'Queda 1' : 'Quedan ' + quedan}</Text>
            </View>

            <View style={styles.info}>
                <Text style={styles.negocio}>{publicacion.negocio}</Text>
                <Text style={styles.retiro}>
                    Retiro hoy {formatearHora(publicacion.retiro_inicio)} – {formatearHora(publicacion.retiro_fin)}
                </Text>
                <Text style={styles.descripcion}>{publicacion.descripcion}</Text>
                <View style={styles.direccion}>
                    <Ionicons name="location-outline" size={18} color={colores.grisTexto} />
                    <Text style={styles.textoDireccion}>{publicacion.direccion}</Text>
                </View>
            </View>

            <View style={styles.barra}>
                {error !== '' && <Text style={styles.error}>{error}</Text>}
                <View style={styles.filaBarra}>
                    <View>
                        <Text style={styles.precio}>{formatearColones(publicacion.precio)}</Text>
                        <Text style={styles.original}>{formatearColones(publicacion.valor_original)}</Text>
                    </View>
                    <View style={styles.boton}>
                        <Boton
                            texto={agotada ? 'Agotada' : 'Reservar'}
                            variante="rojo"
                            onPress={reservarBolsa}
                            deshabilitado={agotada}
                            cargando={reservando}
                        />
                    </View>
                </View>
                <Text style={styles.nota}>Pagás en el local al retirar.</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    centro: {
        flex: 1,
        backgroundColor: colores.blanco,
        justifyContent: 'center',
        padding: 20,
        gap: 16,
    },
    mensaje: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.grisTexto,
        textAlign: 'center',
    },
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
    },
    cerrar: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    foto: {
        height: 200,
        borderRadius: 20,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    textoFoto: {
        fontFamily: fuentes.titulo,
        fontSize: 24,
        color: colores.blanco,
        textAlign: 'center',
    },
    quedan: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: colores.blanco,
        borderRadius: 999,
        overflow: 'hidden',
        paddingHorizontal: 10,
        paddingVertical: 4,
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
        color: colores.negro,
    },
    info: {
        flex: 1,
        marginTop: 20,
        gap: 8,
    },
    negocio: {
        fontFamily: fuentes.titulo,
        fontSize: 26,
        letterSpacing: -1.5, // −6 %
        color: colores.negro,
    },
    retiro: {
        fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.negro,
    },
    descripcion: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
    },
    direccion: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    textoDireccion: {
        flex: 1,
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.grisTexto,
    },
    barra: {
        gap: 8,
        paddingBottom: 16,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
    },
    filaBarra: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    precio: {
        fontFamily: fuentes.titulo,
        fontSize: 24,
        color: colores.negro,
    },
    original: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
        textDecorationLine: 'line-through',
    },
    boton: {
        flex: 1,
    },
    nota: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
        textAlign: 'center',
    },
});

