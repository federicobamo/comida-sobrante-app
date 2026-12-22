import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { CuentaRegresiva } from '../components/cuentaRegresiva';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { formatearColones, formatearHora } from '../utils/formato';

type Parametros = {
    codigo: string;
    negocio: string;
    retiroInicio: string;
    retiroFin: string;
    ahorro: string;
};

export default function ReservaConfirmada() {
    const { codigo, negocio, retiroInicio, retiroFin, ahorro } = useLocalSearchParams<Parametros>();

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.contenido}>
                <Ionicons name="checkmark-circle" size={72} color={colores.rojoMarca} />
                <Text style={styles.titulo}>¡Reserva confirmada!</Text>
                <Text style={styles.subtitulo}>Tu comida te está esperando en {negocio}.</Text>

                <Text style={styles.horario}>
                    Retiro hoy {formatearHora(retiroInicio)} – {formatearHora(retiroFin)}
                </Text>
                <CuentaRegresiva retiroInicio={retiroInicio} retiroFin={retiroFin} />

                <View style={styles.codigo}>
                    <View>
                        <Text style={styles.etiquetaCodigo}>CÓDIGO DE RETIRO</Text>
                        <Text style={styles.ayudaCodigo}>Mostralo al retirar</Text>
                    </View>
                    <Text style={styles.valorCodigo}>#{codigo}</Text>
                </View>

                <View style={styles.impacto}>
                    <Ionicons name="wallet-outline" size={20} color={colores.negro} />
                    <Text style={styles.textoImpacto}>Ahorraste {formatearColones(Number(ahorro))} en esta compra</Text>
                </View>
                <View style={styles.impacto}>
                    <Ionicons name="leaf-outline" size={20} color={colores.negro} />
                    <Text style={styles.textoImpacto}>Salvaste 1 comida de la basura</Text>
                </View>

                <Text style={styles.nota}>Pagás en el local al retirar.</Text>
            </View>

            <View style={styles.botones}>
                <Boton texto="Ver mis pedidos" variante="rojo" onPress={() => router.dismissTo('/pedidos')} />
                <Boton texto="Volver al inicio" variante="gris" onPress={() => router.dismissTo('/inicio')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    contenido: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 32,
        letterSpacing: -1.9, // −6 %
        color: colores.negro,
        textAlign: 'center',
    },
    subtitulo: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.grisTexto,
        textAlign: 'center',
    },
    horario: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.negro,
        backgroundColor: colores.grisClaro,
        borderRadius: 999,
        overflow: 'hidden',
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginTop: 8,
    },
    codigo: {
        alignSelf: 'stretch',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: colores.rojoMarca,
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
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
    impacto: {
        alignSelf: 'stretch',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colores.grisClaro,
        borderRadius: 14,
        padding: 14,
    },
    textoImpacto: {
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.negro,
    },
    botones: {
        gap: 10,
    },
    nota: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
        marginTop: 4,
    },
});