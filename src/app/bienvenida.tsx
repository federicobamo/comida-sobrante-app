import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Bienvenida() {
    return (
        <SafeAreaView style={styles.pantalla}>
            {/* 1. Cuadro rojo: aquí irá la animación */}
            <View style={styles.cuadroRojo}>
                <Pressable style={styles.botonSaltar}>
                    <Text style={styles.textoSaltar}>Saltar</Text>
                </Pressable>
                <Text style={styles.marca}>[NOMBRE APP]</Text>
            </View>

            {/* 2. Textos */}
            <View style={styles.contenido}>
                <Text style={styles.titulo}>
                    Comida buena,{'\n'}a mitad{'\n'}de precio
                    <Text style={styles.registrado}>®</Text>
                </Text>
                <Text style={styles.subtitulo}>
                    Sodas, panaderías y restaurantes venden lo que les sobra del día en bolsas sorpresa.
                </Text>

                {/* 3. Puntos: el primero es el activo */}
                <View style={styles.puntos}>
                    <View style={[styles.punto, styles.puntoActivo]} />
                    <View style={styles.punto} />
                    <View style={styles.punto} />
                </View>
            </View>

            {/* 4. Botones */}
            <View style={styles.botones}>
                <Boton texto="Continuar con Apple" variante="negro" icono="logo-apple" />
                <Boton texto="Continuar con Google" variante="gris" icono="logo-google" />
                <Boton
                    texto="Continuar con correo"
                    variante="rojo"
                    iconoDerecha="arrow-forward"
                    onPress={() => console.log('correo')}
                />

                <Pressable>
                    <Text style={styles.enlace}>Ya tengo cuenta</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
    },

    // 1. Cuadro rojo
    cuadroRojo: {
        height: 330,
        marginHorizontal: 12,
        borderRadius: 28,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botonSaltar: {
        position: 'absolute',
        top: 12,
        right: 12,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.35)',
    },
    textoSaltar: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.blanco,
    },
    marca: {
        fontFamily: fuentes.titulo,
        fontSize: 22,
        letterSpacing: -1.3, // −6 % de 22
        color: colores.blanco,
    },

    // 2. Textos
    contenido: {
        flex: 1, // ocupa el espacio sobrante y empuja los botones abajo
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 46,
        lineHeight: 44,
        letterSpacing: -2.8, // −6 % de 46
        color: colores.negro,
    },
    registrado: {
        fontSize: 16,
        letterSpacing: 0,
    },
    subtitulo: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        marginTop: 12,
    },

    // 3. Puntos
    puntos: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 20,
    },
    punto: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colores.grisLinea,
    },
    puntoActivo: {
        width: 22,
        backgroundColor: colores.rojoMarca,
    },

    // 4. Botones (el estilo de cada botón ahora vive en Boton.tsx)
    botones: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        gap: 10,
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