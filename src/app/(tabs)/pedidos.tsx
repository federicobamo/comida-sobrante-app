import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cancelarReserva, obtenerMisReservas, type ReservaMia } from '../../api/reservas';
import { Boton } from '../../components/Boton';
import { TarjetaPedido } from '../../components/TarjetaPedido';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';
import { avisar, confirmar } from '../../utils/dialogos';

function estaActiva(reserva: ReservaMia): boolean {
    return reserva.es_hoy && !reserva.vencida && (reserva.estado === 'pendiente_pago' || reserva.estado === 'pagada');
}

export default function Pedidos() {
    const [reservas, setReservas] = useState<ReservaMia[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [cancelandoId, setCancelandoId] = useState<number | null>(null);

    async function cargar() {
        setCargando(true);
        setError('');
        try {
            setReservas(await obtenerMisReservas());
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No pudimos cargar tus pedidos.');
        } finally {
            setCargando(false);
        }
    }

    async function cancelar(reserva: ReservaMia) {
        const seguro = await confirmar(
            '¿Cancelar la reserva?',
            'La bolsa de ' + reserva.negocio + ' vuelve a quedar disponible para otra persona.',
            'Sí, cancelar',
        );
        if (!seguro) {
            return;
        }
        setCancelandoId(reserva.id);
        try {
            await cancelarReserva(reserva.id);
            await cargar();
        } catch (e) {
            avisar('No se pudo cancelar', e instanceof Error ? e.message : 'Intentá de nuevo.');
        } finally {
            setCancelandoId(null);
        }
    }

    useFocusEffect(
        useCallback(() => {
            cargar();
        }, []),
    );

    const secciones = [
        { titulo: 'Para retirar hoy', data: reservas.filter((r) => estaActiva(r)) },
        { titulo: 'Anteriores', data: reservas.filter((r) => !estaActiva(r)) },
    ].filter((seccion) => seccion.data.length > 0);

    function dibujarContenido() {
        if (cargando) {
            return (
                <View style={styles.estadoPantalla}>
                    <ActivityIndicator color={colores.rojoMarca} />
                </View>
            );
        }
        if (error !== '') {
            return (
                <View style={styles.estadoPantalla}>
                    <Text style={styles.textoEstado}>{error}</Text>
                    <Boton texto="Reintentar" variante="negro" onPress={cargar} />
                </View>
            );
        }
        if (reservas.length === 0) {
            return (
                <View style={styles.estadoPantalla}>
                    <Text style={styles.textoEstado}>Todavía no reservaste ninguna bolsa.</Text>
                    <Boton texto="Ver bolsas de hoy" variante="rojo" onPress={() => router.navigate('/inicio')} />
                </View>
            );
        }
        return (
            <SectionList
                sections={secciones}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <TarjetaPedido
                        reserva={item}
                        activa={estaActiva(item)}
                        onCancelar={() => cancelar(item)}
                        cancelando={cancelandoId === item.id}
                    />
                )}
                renderSectionHeader={({ section }) => <Text style={styles.seccion}>{section.titulo}</Text>}
                contentContainerStyle={styles.lista}
                stickySectionHeadersEnabled={false}
                showsVerticalScrollIndicator={false}
            />
        );
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={['top']}>
            <Text style={styles.titulo}>Mis pedidos</Text>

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
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.7, // −6 %
        color: colores.negro,
        marginTop: 8,
        marginBottom: 8,
    },
    estadoPantalla: {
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
    lista: {
        gap: 12,
        paddingBottom: 24,
    },
    seccion: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.grisTexto,
        textTransform: 'uppercase',
        marginTop: 12,
    },
});
