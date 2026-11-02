import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

type Canal = 'sms' | 'correo';

const opciones: { valor: Canal; texto: string }[] = [
    { valor: 'sms', texto: 'SMS' },
    { valor: 'correo', texto: 'Correo' },
];

export default function Recuperar() {
    const [canal, setCanal] = useState<Canal>('sms');
    const [celular, setCelular] = useState('');
    const [correo, setCorreo] = useState('');

    const esSms = canal === 'sms';
    const destino = esSms ? '+506 ' + celular : correo;
    const listo = esSms ? celular.length === 8 : correo.includes('@');

    function enviarCodigo() {
        router.push({ pathname: '/codigo', params: { canal, destino } });
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.barra}>
                <Pressable style={styles.volver} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={22} color={colores.negro} />
                </Pressable>
                <Text style={styles.tituloBarra}>Recuperá tu cuenta</Text>
                <Text style={styles.paso}>1/3</Text>
            </View>

            <View style={styles.contenido}>
                <Text style={styles.titulo}>¿Dónde te enviamos el código?</Text>
                <Text style={styles.subtitulo}>Usá el celular o correo con el que te registraste.</Text>

                <View style={styles.selector}>
                    {opciones.map((opcion) => (
                        <Pressable
                            key={opcion.valor}
                            style={[styles.opcion, canal === opcion.valor && styles.opcionActiva]}
                            onPress={() => setCanal(opcion.valor)}
                        >
                            <Text style={[styles.textoOpcion, canal === opcion.valor && styles.textoOpcionActiva]}>
                                {opcion.texto}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {esSms ? (
                    <>
                        <Text style={styles.etiqueta}>Número de celular</Text>
                        <View style={styles.filaCelular}>
                            <View style={styles.prefijo}>
                                <Text style={styles.textoPrefijo}>CR +506</Text>
                            </View>
                            <TextInput
                                style={[styles.campo, styles.campoCelular]}
                                value={celular}
                                onChangeText={setCelular}
                                placeholder="0000 0000"
                                placeholderTextColor={colores.grisTexto}
                                keyboardType="number-pad"
                                maxLength={8}
                            />
                        </View>
                    </>
                ) : (
                    <>
                        <Text style={styles.etiqueta}>Correo</Text>
                        <TextInput
                            style={styles.campo}
                            value={correo}
                            onChangeText={setCorreo}
                            placeholder="marie@correo.com"
                            placeholderTextColor={colores.grisTexto}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                    </>
                )}

                <Text style={styles.ayuda}>
                    Te llega {esSms ? 'un SMS' : 'un correo'} con un código de 6 dígitos.
                </Text>
            </View>

            <View style={styles.pie}>
                <Boton
                    variante="rojo"
                    onPress={enviarCodigo}
                    deshabilitado={!listo}
                    texto={esSms ? 'Enviar código por SMS' : 'Enviar código por correo'}
                />
                <Text style={styles.legal}>Al continuar aceptás recibir un mensaje con tu código.</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: { flex: 1, backgroundColor: colores.blanco },
    barra: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: colores.grisLinea,
    },
    volver: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colores.grisClaro,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tituloBarra: { fontFamily: fuentes.textoSemi, fontSize: 15, color: colores.negro },
    paso: { width: 40, textAlign: 'right', fontFamily: fuentes.texto, fontSize: 14, color: colores.grisTexto },
    contenido: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
    titulo: { fontFamily: fuentes.titulo, fontSize: 32, lineHeight: 34, letterSpacing: -1.9, color: colores.negro },
    subtitulo: { fontFamily: fuentes.texto, fontSize: 14, color: colores.grisTexto, marginTop: 8 },
    selector: {
        flexDirection: 'row',
        backgroundColor: colores.grisClaro,
        borderRadius: 999,
        padding: 4,
        marginTop: 24,
    },
    opcion: { flex: 1, height: 40, borderRadius: 999, justifyContent: 'center', alignItems: 'center' },
    opcionActiva: { backgroundColor: colores.negro },
    textoOpcion: { fontFamily: fuentes.textoSemi, fontSize: 15, color: colores.grisTexto },
    textoOpcionActiva: { color: colores.blanco },
    etiqueta: { fontFamily: fuentes.textoSemi, fontSize: 13, color: colores.negro, marginTop: 24, marginBottom: 6 },
    filaCelular: { flexDirection: 'row', gap: 8 },
    prefijo: {
        height: 52,
        paddingHorizontal: 14,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        justifyContent: 'center',
    },
    textoPrefijo: { fontFamily: fuentes.textoSemi, fontSize: 16, color: colores.negro },
    campo: {
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 16,
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.negro,
    },
    campoCelular: { flex: 1 },
    ayuda: { fontFamily: fuentes.texto, fontSize: 13, color: colores.grisTexto, marginTop: 8 },
    pie: { paddingHorizontal: 20, paddingBottom: 16, gap: 10 },
    legal: { fontFamily: fuentes.texto, fontSize: 12, color: colores.grisTexto, textAlign: 'center' },
});