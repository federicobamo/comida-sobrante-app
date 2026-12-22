import { router } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { type ReservaMia } from '../api/reservas';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { formatearColones, formatearFecha, formatearHora } from '../utils/formato';

const ESTADOS: Record<string, string> = {
    pendiente_pago: 'Pagás al retirar',
    pagada: 'Pagada',
    entregada: 'Entregada',
    no_retirada: 'No retirada',
    cancelada: 'Cancelada',
};

type TarjetaPedidoProps = {
    reserva: ReservaMia;
    activa: boolean;
    onCancelar: () => void;
    cancelando: boolean;
};

export function TarjetaPedido({ reserva, activa, onCancelar, cancelando }: TarjetaPedidoProps) {
    const dia = reserva.es_hoy ? 'Hoy' : formatearFecha(reserva.fecha);
    const estado = reserva.vencida ? 'Vencida' : (ESTADOS[reserva.estado] ?? reserva.estado);
    const faltaCalificar = reserva.estado === 'entregada' && !reserva.calificada;

    function abrirDetalle() {
        router.push({ pathname: '/pedido/[id]', params: { id: String(reserva.id) } });
    }

    return (
        <Pressable style={[styles.tarjeta, activa && styles.tarjetaActiva]} onPress={abrirDetalle}>
            <View style={styles.fila}>
                <Text style={styles.negocio}>{reserva.negocio}</Text>
                <Text style={styles.estado}>{estado}</Text>
            </View>
            <Text style={styles.detalle}>
                {reserva.bolsa} · {formatearColones(reserva.precio_pagado)}
            </Text>
            <Text style={styles.detalle}>
                {dia} · {formatearHora(reserva.retiro_inicio)} – {formatearHora(reserva.retiro_fin)}
            </Text>

            {activa && (
                <View style={styles.codigo}>
                    <Text style={styles.etiquetaCodigo}>CÓDIGO DE RETIRO</Text>
                    <Text style={styles.valorCodigo}>#{reserva.codigo_retiro}</Text>
                </View>
            )}

            {faltaCalificar && <Text style={styles.calificar}>Calificá tu bolsa →</Text>}

            {reserva.se_puede_cancelar && (
                <Pressable style={styles.cancelar} onPress={onCancelar} disabled={cancelando}>
                    {cancelando ? (
                        <ActivityIndicator size="small" color={colores.rojoMarca} />
                    ) : (
                        <Text style={styles.textoCancelar}>Cancelar reserva</Text>
                    )}
                </Pressable>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        backgroundColor: colores.grisClaro,
        borderRadius: 16,
        padding: 16,
        gap: 4,
    },
    tarjetaActiva: {
        borderWidth: 2,
        borderColor: colores.rojoMarca,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    negocio: {
        flex: 1,
        fontFamily: fuentes.textoSemi,
        fontSize: 16,
        color: colores.negro,
    },
    estado: {
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
        color: colores.grisTexto,
    },
    detalle: {
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.grisTexto,
    },
    codigo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: colores.blanco,
        marginTop: 10,
        paddingTop: 10,
    },
    etiquetaCodigo: {
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
        color: colores.negro,
    },
    valorCodigo: {
        fontFamily: fuentes.titulo,
        fontSize: 24,
        color: colores.rojoMarca,
    },
    calificar: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
        marginTop: 6,
    },
    cancelar: {
        alignSelf: 'flex-start',
        paddingVertical: 6,
        marginTop: 4,
    },
    textoCancelar: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
        textDecorationLine: 'underline',
    },
});
