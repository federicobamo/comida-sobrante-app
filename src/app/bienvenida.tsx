import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
    FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { diapositivas, type Diapositiva } from '../data/diapositivas';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Bienvenida() {
    const [actual, setActual] = useState(0);
    const { width } = useWindowDimensions();
    const listaRef = useRef<FlatList<Diapositiva>>(null);
    const ultima = diapositivas.length - 1;

    function saltar() {
        listaRef.current?.scrollToIndex({ index: ultima });
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <FlatList
                ref={listaRef}
                style={styles.lista}
                data={diapositivas}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                scrollEventThrottle={16}
                getItemLayout={(_, index) => ({
                    length: width,
                    offset: width * index,
                    index,
                })}
                onScroll={(e) => {
                    const pagina = Math.round(e.nativeEvent.contentOffset.x / width);
                    setActual(pagina);
                }}
                renderItem={({ item, index }) => (
                    <View style={{ width }}>
                        {/* 1. Cuadro rojo: aquí irá la animación */}
                        <View style={styles.cuadroRojo}>
                            {index !== ultima && (
                                <Pressable style={styles.botonSaltar} onPress={saltar}>
                                    <Text style={styles.textoSaltar}>Saltar</Text>
                                </Pressable>
                            )}
                            <Text style={styles.marca}>[ANIMACIÓN LOGO]</Text>
                        </View>

                        {/* 2. Textos */}
                        <View style={styles.contenido}>
                            <Text style={styles.titulo}>
                                {item.titulo}
                                <Text style={styles.registrado}>®</Text>
                            </Text>
                            <Text style={styles.subtitulo}>{item.subtitulo}</Text>
                        </View>
                    </View>
                )}
            />

            {/* 3. Puntos: el activo sigue a la diapositiva actual */}
            <View style={styles.puntos}>
                {diapositivas.map((diapositiva, i) => (
                    <View
                        key={diapositiva.id}
                        style={[styles.punto, i === actual && styles.puntoActivo]}
                    />
                ))}
            </View>

            {/* 4. Botones */}
            <View style={styles.botones}>
                <Boton texto="Continuar con Apple" variante="negro" icono="logo-apple" />
                <Boton texto="Continuar con Google" variante="gris" icono="logo-google" />
                <Boton
                    texto="Continuar con correo"
                    variante="rojo"
                    iconoDerecha="arrow-forward"
                    onPress={() => router.push('/registro')}
                />
                <Pressable onPress={() => router.push('/iniciar-sesion')}>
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
    lista: {
        flex: 1, // la lista ocupa el espacio sobrante y empuja los botones abajo
    },

    // 1. Cuadro rojo
    cuadroRojo: {
        height: 240,
        marginTop: 24,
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
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 42,
        lineHeight: 44,
        letterSpacing: -2.5, // −6 % de 42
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
        paddingHorizontal: 20,
        paddingVertical: 16,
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

    // 4. Botones (el estilo de cada botón vive en Boton.tsx)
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