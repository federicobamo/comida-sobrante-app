import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    entregarPedido, obtenerMisNegocios, obtenerPedidosDeHoy, type Negocio, type PedidoNegocio,
} from '../api/negocio';
import { Boton } from '../components/Boton';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { formatearColones, formatearHora } from '../utils/formato';

type Mensaje = { tipo: 'ok' | 'error'; texto: string } | null;

const ESTADOS: Record<string, string> = {
    pendiente_pago: 'Paga al retirar',
    pagada: 'Pagada',
    entregada: 'Entregada',
};

export default function MiNegocio() {
    const [negocios, setNegocios] = useState<Negocio[]>([]);
    const [pedidos, setPedidos] = useState<PedidoNegocio[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [codigo, setCodigo] = useState('');
    const [entregando, setEntregando] = useState(false);
    const [mensaje, setMensaje] = useState<Mensaje>(null);

    async function cargar() {
        setError('');
        try {
            const [misNegocios, deHoy] = await Promise.all([obtenerMisNegocios(), obtenerPedidosDeHoy()]);
            setNegocios(misNegocios);
            setPedidos(deHoy);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No pudimos cargar tus pedidos.');
        } finally {
            setCargando(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            cargar();
        }, []),
    );

    async function entregar() {
        const limpio = codigo.trim().toUpperCase().replace('#', '');
        if (limpio.length !== 4) {
            setMensaje({ tipo: 'error', texto: 'El código tiene 4 caracteres, como A7K2.' });
            return;
        }
        setEntregando(true);
        setMensaje(null);
        try {
            const entrega = await entregarPedido(limpio);
            setMensaje({
                tipo: 'ok',
                texto: '#' + entrega.codigo_retiro + ' entregado: ' + entrega.bolsa
                    + '. Cobrá ' + formatearColones(entrega.precio_pagado) + '.',
            });
            setCodigo('');
            await cargar();
        } catch (e) {
            setMensaje({ tipo: 'error', texto: e instanceof Error ? e.message : 'Intentá de nuevo.' });
        } finally {
            setEntregando(false);
        }
    }

    const pendientes = pedidos.filter((p) => p.estado !== 'entregada').length;

    const validador = (
        <View style={styles.validador}>
            <Text style={styles.etiqueta}>CÓDIGO DEL CLIENTE</Text>
            <View style={styles.filaCodigo}>
                <Text style={styles.numeral}>#</Text>
                <TextInput
                    style={styles.campo}
                    value={codigo}
                    onChangeText={(texto) => setCodigo(texto.toUpperCase())}
                    placeholder="A7K2"
                    placeholderTextColor={colores.grisLinea}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    maxLength={5}
                    returnKeyType="done"
                    onSubmitEditing={entregar}
                />
            </View>
            <Boton texto="Entregar" variante="rojo" icono="checkmark" onPress={entregar} cargando={entregando} />
            {mensaje !== null && (
                <Text style={[styles.mensaje, mensaje.tipo === 'ok' ? styles.mensajeOk : styles.mensajeError]}>
                    {mensaje.texto}
                </Text>
            )}
            <Text style={styles.seccion}>Pedidos de hoy · {pendientes} por entregar</Text>
        </View>
    );

    function dibujarContenido() {
        if (cargando) {
            return (
                <View style={styles.estado}>
                    <ActivityIndicator color={colores.rojoMarca} />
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
        if (negocios.length === 0) {
            return (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>Tu cuenta no tiene ningún negocio todavía.</Text>
                </View>
            );
        }
        return (
            <FlatList
                data={pedidos}
                keyExtractor={(item) => String(item.id)}
                ListHeaderComponent={validador}
                ListEmptyComponent={<Text style={styles.textoEstado}>Hoy todavía nadie reservó.</Text>}
                renderItem={({ item }) => (
                    <View style={[styles.pedido, item.estado === 'entregada' && styles.pedidoEntregado]}>
                        <Text style={styles.codigoPedido}>#{item.codigo_retiro}</Text>
                        <View style={styles.datosPedido}>
                            <Text style={styles.bolsa}>{item.bolsa}</Text>
                            <Text style={styles.detalle}>
                                {item.cliente} · {formatearHora(item.retiro_inicio)} – {formatearHora(item.retiro_fin)}
                            </Text>
                        </View>
                        <Text style={styles.estadoPedido}>{ESTADOS[item.estado] ?? item.estado}</Text>
                    </View>
                )}
                contentContainerStyle={styles.lista}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            />
        );
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.encabezado}>
                <Pressable style={styles.volver} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={26} color={colores.negro} />
                </Pressable>
                <View style={styles.titulos}>
                    <Text style={styles.titulo}>Mi negocio</Text>
                    {negocios.length > 0 && (
                        <Text style={styles.subtitulo} numberOfLines={1}>
                            {negocios.map((n) => n.nombre).join(' · ')}
                        </Text>
                    )}
                </View>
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
    encabezado: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 8,
    },
    volver: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    titulos: {
        flex: 1,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.2,
        color: colores.negro,
    },
    subtitulo: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
    },
    validador: {
        backgroundColor: colores.grisClaro,
        borderRadius: 20,
        padding: 16,
        gap: 12,
        marginBottom: 8,
    },
    etiqueta: {
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
        color: colores.grisTexto,
    },
    filaCodigo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colores.blanco,
        borderRadius: 14,
        paddingHorizontal: 16,
    },
    numeral: {
        fontFamily: fuentes.titulo,
        fontSize: 36,
        color: colores.rojoMarca,
    },
    campo: {
        flex: 1,
        height: 64,
        fontFamily: fuentes.titulo,
        fontSize: 36,
        letterSpacing: 6,
        color: colores.negro,
        marginLeft: 4,
    },
    mensaje: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        lineHeight: 20,
    },
    mensajeOk: {
        color: colores.verdeAhorro,
    },
    mensajeError: {
        color: colores.rojoMarca,
    },
    seccion: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.grisTexto,
        textTransform: 'uppercase',
        marginTop: 12,
    },
    lista: {
        gap: 10,
        paddingBottom: 24,
    },
    pedido: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: colores.grisLinea,
        borderRadius: 14,
        padding: 14,
    },
    pedidoEntregado: {
        opacity: 0.5,
    },
    codigoPedido: {
        fontFamily: fuentes.titulo,
        fontSize: 20,
        color: colores.rojoMarca,
    },
    datosPedido: {
        flex: 1,
    },
    bolsa: {
        fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.negro,
    },
    detalle: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
    },
    estadoPedido: {
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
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
});
