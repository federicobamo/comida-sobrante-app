import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { crearNegocio, editarNegocio, obtenerNegocio } from '../api/negocio';
import { Boton } from '../components/Boton';
import { Campo } from '../components/Campo';
import { Opciones } from '../components/Opciones';
import { TIPOS, ZONAS, zonaDe, type TipoNegocio, type Zona } from '../data/opcionesNegocio';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { avisar } from '../utils/dialogos';
import { obtenerUbicacionActual, type Punto } from '../utils/ubicacion';

function soloNumeros(texto: string): string {
    return texto.replace(/[^0-9]/g, '');
}

export default function RegistrarNegocio() {
    const { id } = useLocalSearchParams<{ id?: string }>();
    const editando = id !== undefined;

    const [nombre, setNombre] = useState('');
    const [tipo, setTipo] = useState<TipoNegocio | null>(null);
    const [zona, setZona] = useState<Zona | null>(null);
    const [exacta, setExacta] = useState<Punto | null>(null);
    const [direccion, setDireccion] = useState('');
    const [telefono, setTelefono] = useState('');
    const [error, setError] = useState('');
    const [guardando, setGuardando] = useState(false);
    const [buscandoUbicacion, setBuscandoUbicacion] = useState(false);
    const [cargando, setCargando] = useState(editando);
    const [errorCarga, setErrorCarga] = useState('');

    useEffect(() => {
        if (!editando) return;
        async function cargar() {
            try {
                const negocio = await obtenerNegocio(Number(id));
                setNombre(negocio.nombre);
                setTipo(negocio.tipo);
                setDireccion(negocio.direccion);
                setTelefono(negocio.telefono ?? '');
                const zonaGuardada = zonaDe(negocio.latitud, negocio.longitud);
                if (zonaGuardada !== null) {
                    setZona(zonaGuardada);
                } else {
                    setExacta({ latitud: negocio.latitud, longitud: negocio.longitud });
                }
            } catch (e) {
                setErrorCarga(e instanceof Error ? e.message : 'No pudimos cargar el negocio.');
            } finally {
                setCargando(false);
            }
        }
        cargar();
    }, [id]);

    useEffect(() => {
        setError('');
    }, [nombre, tipo, zona, exacta, direccion, telefono]);

    function elegirZona(nueva: Zona) {
        setZona(nueva);
        setExacta(null);
    }

    async function usarMiUbicacion() {
        setBuscandoUbicacion(true);
        try {
            const punto = await obtenerUbicacionActual();
            setExacta(punto);
            setZona(null);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No pudimos ubicarte. Elegí una zona.');
        } finally {
            setBuscandoUbicacion(false);
        }
    }

    function revisar(): string | null {
        if (nombre.trim().length < 3) return 'Escribí el nombre del negocio (al menos 3 letras).';
        if (tipo === null) return 'Elegí qué tipo de negocio es.';
        if (zona === null && exacta === null) return 'Elegí la zona o usá tu ubicación actual.';
        if (direccion.trim().length < 5) return 'Escribí la dirección con señas, para que lo encuentren.';
        if (telefono !== '' && telefono.length !== 8) return 'El teléfono tiene 8 números, o dejalo vacío.';
        return null;
    }

    async function guardar() {
        const problema = revisar();
        const lugar = exacta ?? ZONAS.find((z) => z.valor === zona);
        if (problema !== null || tipo === null || lugar === undefined) {
            setError(problema ?? '');
            return;
        }
        const datos = {
            nombre: nombre.trim(),
            tipo,
            direccion: direccion.trim(),
            latitud: lugar.latitud,
            longitud: lugar.longitud,
            telefono: telefono === '' ? null : telefono,
        };
        setGuardando(true);
        try {
            if (editando) {
                await editarNegocio(Number(id), datos);
                avisar('Guardado', 'Los cambios de ' + datos.nombre + ' ya se ven en Filo.');
                router.back();
            } else {
                const negocio = await crearNegocio(datos);
                avisar('¡Listo!', negocio.nombre + ' ya está en Filo. Ahora creá tu primera oferta.');
                router.replace('/mi-negocio');
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No pudimos guardar el negocio. Intentá de nuevo.');
        } finally {
            setGuardando(false);
        }
    }

    function dibujarFormulario() {
        if (cargando) {
            return (
                <View style={styles.estado}>
                    <ActivityIndicator color={colores.rojoMarca} />
                </View>
            );
        }
        if (errorCarga !== '') {
            return (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>{errorCarga}</Text>
                    <Boton texto="Volver" variante="negro" onPress={() => router.back()} />
                </View>
            );
        }
        return (
            <ScrollView
                contentContainerStyle={styles.formulario}
                keyboardShouldPersistTaps="handled"
                automaticallyAdjustKeyboardInsets
                showsVerticalScrollIndicator={false}
            >
                {!editando && (
                    <Text style={styles.intro}>
                        Con tu negocio en Filo, publicás lo que te sobra cada día y la gente lo rescata.
                    </Text>
                )}

                <Campo
                    etiqueta="Nombre del negocio"
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Soda Doña Mari"
                    maxLength={100}
                />

                <Opciones etiqueta="Tipo" opciones={TIPOS} valor={tipo} onCambiar={setTipo} />

                <Opciones
                    etiqueta="Zona"
                    opciones={ZONAS}
                    valor={zona}
                    onCambiar={elegirZona}
                    ayuda="Si estás en el local, mejor usá tu ubicación: así te encuentran exacto."
                />

                <View style={styles.ubicacion}>
                    {exacta !== null && (
                        <View style={styles.puntoExacto}>
                            <Ionicons name="location" size={22} color={colores.rojoMarca} />
                            <View style={styles.datosPunto}>
                                <Text style={styles.tituloPunto}>Ubicación exacta</Text>
                                <Text style={styles.coordenadas}>
                                    {exacta.latitud}, {exacta.longitud}
                                </Text>
                            </View>
                        </View>
                    )}
                    <Boton
                        texto={exacta === null ? 'Usar mi ubicación actual' : 'Actualizar mi ubicación'}
                        variante="gris"
                        icono="locate-outline"
                        onPress={usarMiUbicacion}
                        cargando={buscandoUbicacion}
                    />
                </View>

                <Campo
                    etiqueta="Dirección con señas"
                    value={direccion}
                    onChangeText={setDireccion}
                    placeholder="100 m sur de la iglesia, local esquinero"
                    multiline
                    maxLength={250}
                />

                <Campo
                    etiqueta="Teléfono (opcional)"
                    value={telefono}
                    onChangeText={(texto) => setTelefono(soloNumeros(texto))}
                    placeholder="88881234"
                    keyboardType="number-pad"
                    maxLength={8}
                    ayuda="8 números, sin guiones."
                />

                {error !== '' && <Text style={styles.error}>{error}</Text>}

                <Boton
                    texto={editando ? 'Guardar cambios' : 'Crear negocio'}
                    variante="rojo"
                    icono={editando ? 'checkmark' : 'storefront-outline'}
                    onPress={guardar}
                    cargando={guardando}
                />
            </ScrollView>
        );
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.encabezado}>
                <Pressable style={styles.volver} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={26} color={colores.negro} />
                </Pressable>
                <Text style={styles.titulo}>{editando ? 'Editar negocio' : 'Registrar negocio'}</Text>
            </View>

            {dibujarFormulario()}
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
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.2,
        color: colores.negro,
    },
    formulario: {
        gap: 18,
        paddingBottom: 32,
    },
    intro: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
    },
    ubicacion: {
        gap: 10,
        marginTop: -6,
    },
    puntoExacto: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderWidth: 1.5,
        borderColor: colores.rojoMarca,
        borderRadius: 16,
        padding: 14,
    },
    datosPunto: {
        flex: 1,
        gap: 2,
    },
    tituloPunto: {
        fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.negro,
    },
    coordenadas: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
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
