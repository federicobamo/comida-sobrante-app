import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { type ComponentProps, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    calificarReserva, obtenerReserva, reportarReserva, type MotivoReporte, type ReservaDetalle,
} from '../../api/reservas';
import { Boton } from '../../components/Boton';
import { Campo } from '../../components/Campo';
import { Estrellas } from '../../components/Estrellas';
import { Opciones } from '../../components/Opciones';
import { Panel } from '../../components/Panel';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';
import { avisar } from '../../utils/dialogos';
import { formatearColones, formatearFecha, formatearHora } from '../../utils/formato';

const ESTADOS: Record<string, string> = {
    pendiente_pago: 'Pagás al retirar',
    pagada: 'Pagada',
    entregada: 'Entregada',
    no_retirada: 'No retirada',
    cancelada: 'Cancelada',
};

const MOTIVOS = [
    { valor: 'no_entregada', etiqueta: 'No me la entregaron' },
    { valor: 'mal_estado', etiqueta: 'La comida estaba mala' },
    { valor: 'incompleta', etiqueta: 'Faltaba algo' },
    { valor: 'otro', etiqueta: 'Otro' },
] as const;

export default function DetallePedido() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [reserva, setReserva] = useState<ReservaDetalle | null>(null);
    const [error, setError] = useState('');

    const [estrellas, setEstrellas] = useState(0);
    const [comentario, setComentario] = useState('');
    const [enviandoCalificacion, setEnviandoCalificacion] = useState(false);

    const [reportando, setReportando] = useState(false);
    const [motivo, setMotivo] = useState<MotivoReporte | null>(null);
    const [detalle, setDetalle] = useState('');
    const [errorReporte, setErrorReporte] = useState('');
    const [enviandoReporte, setEnviandoReporte] = useState(false);

    async function cargar() {
        setError('');
        try {
            setReserva(await obtenerReserva(Number(id)));
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No pudimos cargar el pedido.');
        }
    }

    useEffect(() => {
        cargar();
    }, [id]);

    async function enviarCalificacion() {
        if (estrellas === 0) {
            avisar('Falta algo', 'Tocá las estrellas para calificar.');
            return;
        }
        setEnviandoCalificacion(true);
        try {
            await calificarReserva(Number(id), estrellas, comentario);
            await cargar();
        } catch (e) {
            avisar('No se guardó', e instanceof Error ? e.message : 'Intentá de nuevo.');
        } finally {
            setEnviandoCalificacion(false);
        }
    }

    async function enviarReporte() {
        if (motivo === null) {
            setErrorReporte('Elegí qué pasó.');
            return;
        }
        if (motivo === 'otro' && detalle.trim() === '') {
            setErrorReporte('Contanos qué pasó.');
            return;
        }
        setEnviandoReporte(true);
        setErrorReporte('');
        try {
            await reportarReserva(Number(id), motivo, detalle);
            setReportando(false);
            await cargar();
        } catch (e) {
            setErrorReporte(e instanceof Error ? e.message : 'No pudimos enviar el reporte.');
        } finally {
            setEnviandoReporte(false);
        }
    }

    function dibujarContenido() {
        if (error !== '') {
            return (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>{error}</Text>
                    <Boton texto="Volver" variante="negro" onPress={() => router.back()} />
                </View>
            );
        }
        if (reserva === null) {
            return (
                <View style={styles.estado}>
                    <ActivityIndicator color={colores.rojoMarca} />
                </View>
            );
        }

        const activa = reserva.es_hoy && !reserva.vencida
            && (reserva.estado === 'pendiente_pago' || reserva.estado === 'pagada');
        const dia = reserva.es_hoy ? 'Hoy' : formatearFecha(reserva.fecha);
        const estado = reserva.vencida ? 'Vencida' : (ESTADOS[reserva.estado] ?? reserva.estado);
        const motivoReportado = MOTIVOS.find((m) => m.valor === reserva.reporte_motivo);

        return (
            <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
                <View style={styles.cabecera}>
                    <Text style={styles.negocio}>{reserva.negocio}</Text>
                    <Text style={styles.chip}>{estado}</Text>
                </View>
                <Text style={styles.bolsa}>{reserva.bolsa}</Text>

                {activa && (
                    <View style={styles.codigo}>
                        <View>
                            <Text style={styles.etiquetaCodigo}>CÓDIGO DE RETIRO</Text>
                            <Text style={styles.ayudaCodigo}>Mostralo al retirar</Text>
                        </View>
                        <Text style={styles.valorCodigo}>#{reserva.codigo_retiro}</Text>
                    </View>
                )}

                {reserva.vencida && (
                    <View style={styles.aviso}>
                        <Ionicons name="alert-circle-outline" size={20} color={colores.negro} />
                        <Text style={styles.textoAviso}>El horario de retiro terminó y la bolsa no se retiró.</Text>
                    </View>
                )}

                <View style={styles.datos}>
                    <Dato icono="time-outline" texto={dia + ' · ' + formatearHora(reserva.retiro_inicio) + ' – ' + formatearHora(reserva.retiro_fin)} />
                    <Dato icono="location-outline" texto={reserva.direccion} />
                    <Dato
                        icono="pricetag-outline"
                        texto={formatearColones(reserva.precio_pagado) + ' (valía ' + formatearColones(reserva.valor_original) + ')'}
                    />
                    {reserva.telefono !== null && <Dato icono="call-outline" texto={reserva.telefono} />}
                </View>

                {reserva.estado === 'entregada' && reserva.estrellas === null && (
                    <View style={styles.seccion}>
                        <Text style={styles.tituloSeccion}>¿Qué tal estuvo?</Text>
                        <Estrellas valor={estrellas} onCambiar={setEstrellas} />
                        <Campo
                            etiqueta="Comentario (opcional)"
                            value={comentario}
                            onChangeText={setComentario}
                            placeholder="Lo que más te gustó, o lo que mejorarías"
                            multiline
                            maxLength={300}
                        />
                        <Boton
                            texto="Enviar calificación"
                            variante="rojo"
                            onPress={enviarCalificacion}
                            cargando={enviandoCalificacion}
                        />
                    </View>
                )}

                {reserva.estrellas !== null && (
                    <View style={styles.seccion}>
                        <Text style={styles.tituloSeccion}>Tu calificación</Text>
                        <Estrellas valor={reserva.estrellas} tamano={24} />
                        {reserva.comentario !== null && <Text style={styles.comentario}>«{reserva.comentario}»</Text>}
                    </View>
                )}

                {motivoReportado !== undefined ? (
                    <View style={styles.aviso}>
                        <Ionicons name="flag-outline" size={20} color={colores.negro} />
                        <Text style={styles.textoAviso}>
                            Reportaste este pedido: {motivoReportado.etiqueta}. Te vamos a escribir pronto.
                        </Text>
                    </View>
                ) : (
                    reserva.estado !== 'cancelada' && (
                        <Pressable style={styles.reportar} onPress={() => setReportando(true)}>
                            <Ionicons name="flag-outline" size={18} color={colores.rojoMarca} />
                            <Text style={styles.textoReportar}>Reportar un problema</Text>
                        </Pressable>
                    )
                )}
            </ScrollView>
        );
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.encabezado}>
                <Pressable style={styles.volver} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={26} color={colores.negro} />
                </Pressable>
                <Text style={styles.titulo}>Tu pedido</Text>
            </View>

            {dibujarContenido()}

            <Panel visible={reportando} titulo="Reportar un problema" onCerrar={() => setReportando(false)}>
                <Opciones etiqueta="¿Qué pasó?" opciones={MOTIVOS} valor={motivo} onCambiar={setMotivo} />
                <Campo
                    etiqueta={motivo === 'otro' ? 'Contanos qué pasó' : 'Detalle (opcional)'}
                    value={detalle}
                    onChangeText={setDetalle}
                    multiline
                    maxLength={500}
                />
                {errorReporte !== '' && <Text style={styles.error}>{errorReporte}</Text>}
                <Boton texto="Enviar reporte" variante="rojo" onPress={enviarReporte} cargando={enviandoReporte} />
            </Panel>
        </SafeAreaView>
    );
}

type DatoProps = {
    icono: ComponentProps<typeof Ionicons>['name'];
    texto: string;
};

function Dato({ icono, texto }: DatoProps) {
    return (
        <View style={styles.dato}>
            <Ionicons name={icono} size={20} color={colores.grisTexto} />
            <Text style={styles.textoDato}>{texto}</Text>
        </View>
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
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.2,
        color: colores.negro,
    },
    contenido: {
        gap: 16,
        paddingBottom: 32,
    },
    cabecera: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    negocio: {
        flex: 1,
        fontFamily: fuentes.titulo,
        fontSize: 22,
        color: colores.negro,
    },
    chip: {
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
        color: colores.negro,
        backgroundColor: colores.grisClaro,
        borderRadius: 999,
        overflow: 'hidden',
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    bolsa: {
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.grisTexto,
        marginTop: -10,
    },
    codigo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: colores.rojoMarca,
        borderRadius: 16,
        padding: 16,
    },
    etiquetaCodigo: {
        fontFamily: fuentes.textoSemi,
        fontSize: 12,
        color: colores.negro,
    },
    ayudaCodigo: {
        fontFamily: fuentes.texto,
        fontSize: 12,
        color: colores.grisTexto,
    },
    valorCodigo: {
        fontFamily: fuentes.titulo,
        fontSize: 30,
        color: colores.rojoMarca,
    },
    datos: {
        backgroundColor: colores.grisClaro,
        borderRadius: 16,
        padding: 16,
        gap: 12,
    },
    dato: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    textoDato: {
        flex: 1,
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.negro,
    },
    seccion: {
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: colores.grisLinea,
        paddingTop: 16,
    },
    tituloSeccion: {
        fontFamily: fuentes.titulo,
        fontSize: 20,
        color: colores.negro,
    },
    comentario: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.grisTexto,
    },
    aviso: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderWidth: 1,
        borderColor: colores.grisLinea,
        borderRadius: 14,
        padding: 14,
    },
    textoAviso: {
        flex: 1,
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.negro,
    },
    reportar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
    },
    textoReportar: {
        fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.rojoMarca,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.rojoMarca,
    },
    estado: {
        paddingVertical: 40,
        gap: 16,
    },
    textoEstado: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.grisTexto,
        textAlign: 'center',
    },
});
