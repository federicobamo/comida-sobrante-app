import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { type Publicacion } from '../api/publicaciones';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { formatearColones, formatearHora } from '../utils/formato'

type TarjetaBolsaProps = {
    publicacion: Publicacion;
};
export function TarjetaBolsa({ publicacion }: TarjetaBolsaProps) {
    const quedan = publicacion.cantidad_disponible;

    function abrirDetalle() {
        router.push({pathname: '/bolsa/[id]', params: {id: String(publicacion.id)}});
    }

    return (
        <Pressable style={styles.tarjeta} onPress={abrirDetalle}>
            <View style={styles.foto}>
                <Text style={styles.textoFoto}>{publicacion.bolsa}</Text>
                <Text style={styles.quedan}>{quedan === 1 ? 'Queda 1' : 'Quedan ' + quedan}</Text>
            </View>
            <View style={styles.info}>
                <View style={styles.datos}>
                    <Text style={styles.negocio}>{publicacion.negocio}</Text>
                    <Text style={styles.detalle} numberOfLines={1}>{publicacion.direccion}</Text>
                    <Text style={styles.detalle}>
                        Retiro {formatearHora(publicacion.retiro_inicio)} – {formatearHora(publicacion.retiro_fin)}
                    </Text>
                </View>
                <View style={styles.precios}>
                    <Text style={styles.precio}>{formatearColones(publicacion.precio)}</Text>
                    <Text style={styles.original}>{formatearColones(publicacion.valor_original)}</Text>
                </View>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        width: 300,
        borderRadius: 20,
        backgroundColor: colores.grisClaro,
        overflow: 'hidden',
    },
    foto: {
        height: 150,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    textoFoto: {
        fontFamily: fuentes.titulo,
        fontSize: 20,
        color: colores.blanco,
        textAlign: 'center',
    },

    quedan: {
            position: 'absolute',
            top: 10,
            right: 10,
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
    flexDirection: 'row',
        padding: 14,
        gap: 10,
    },
    datos: {
    flex: 1,
        gap: 2,
    },
    negocio: {
    fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.negro,
    },
    detalle: {
    fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
    },
    precios: {
        alignItems: 'flex-end',
    },
    precio: {
        fontFamily: fuentes.titulo,
        fontSize: 18,
        color: colores.negro,
    },
    original: {
        fontFamily: fuentes.texto,
        fontSize: 12,
        color: colores.grisTexto,
        textDecorationLine: 'line-through',
    },
});


