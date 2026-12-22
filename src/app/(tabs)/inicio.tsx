import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { obtenerIdsFavoritos } from '../../api/favoritos';
import { obtenerPublicacionesHoy, type Publicacion } from '../../api/publicaciones';
import { Boton } from '../../components/Boton';
import { LogoFilo } from '../../components/LogoFilo';
import { Opciones } from '../../components/Opciones';
import { Panel } from '../../components/Panel';
import { TarjetaBolsa } from '../../components/TarjetaBolsa';
import { DISTANCIAS, PRECIOS, type Distancia, type Precio } from '../../data/filtros';
import { TIPOS, ZONAS, type TipoNegocio, type Zona } from '../../data/opcionesNegocio';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';
import { obtenerUbicacionActual, ubicacionSiHayPermiso, type Punto } from '../../utils/ubicacion';

type Lugar = {
    punto: Punto;
    etiqueta: string;
    zona: Zona | null;
};

export default function Inicio() {
    const [publicaciones, setPublicaciones] = useState<Publicacion[]>([]);
    const [favoritos, setFavoritos] = useState<number[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const [texto, setTexto] = useState('');
    const [busqueda, setBusqueda] = useState('');
    const [tipo, setTipo] = useState<TipoNegocio | null>(null);
    const [distancia, setDistancia] = useState<Distancia>('todas');
    const [precio, setPrecio] = useState<Precio>('todos');
    const [lugar, setLugar] = useState<Lugar | null>(null);

    const [panel, setPanel] = useState<'ubicacion' | 'filtros' | null>(null);
    const [buscandoUbicacion, setBuscandoUbicacion] = useState(false);
    const [errorUbicacion, setErrorUbicacion] = useState('');

    // Al abrir: si ya dio permiso antes, lo ubicamos sin preguntar
    useEffect(() => {
        ubicacionSiHayPermiso().then((punto) => {
            if (punto !== null) {
                setLugar({ punto, etiqueta: 'Tu ubicación', zona: null });
            }
        });
    }, []);

    // Debounce: buscamos 400 ms después de la última tecla, no en cada una
    useEffect(() => {
        const espera = setTimeout(() => setBusqueda(texto.trim()), 400);
        return () => clearTimeout(espera);
    }, [texto]);

    async function cargar() {
        setCargando(true);
        setError('');
        try {
            const [datos, ids] = await Promise.all([
                obtenerPublicacionesHoy({
                    texto: busqueda,
                    tipo,
                    precioMax: precio === 'todos' ? null : Number(precio),
                    punto: lugar?.punto ?? null,
                    radioKm: distancia === 'todas' ? null : Number(distancia),
                }),
                obtenerIdsFavoritos().catch(() => []),
            ]);
            setPublicaciones(datos);
            setFavoritos(ids);
        } catch {
            setError('No pudimos cargar las bolsas. Revisá tu conexión.');
        } finally {
            setCargando(false);
        }
    }

    // Se vuelve a cargar al entrar a la pestaña y cada vez que cambia un filtro
    useFocusEffect(
        useCallback(() => {
            cargar();
        }, [busqueda, tipo, precio, distancia, lugar]),
    );

    function cambiarFavorito(negocioId: number, favorito: boolean) {
        setFavoritos((actuales) =>
            favorito ? [...actuales, negocioId] : actuales.filter((id) => id !== negocioId),
        );
    }

    async function usarMiUbicacion() {
        setBuscandoUbicacion(true);
        setErrorUbicacion('');
        try {
            const punto = await obtenerUbicacionActual();
            setLugar({ punto, etiqueta: 'Tu ubicación', zona: null });
            setPanel(null);
        } catch (e) {
            setErrorUbicacion(e instanceof Error ? e.message : 'No pudimos ubicarte. Elegí una zona.');
        } finally {
            setBuscandoUbicacion(false);
        }
    }

    function elegirZona(valor: Zona) {
        const zona = ZONAS.find((z) => z.valor === valor);
        if (zona === undefined) return;
        setLugar({
            punto: { latitud: zona.latitud, longitud: zona.longitud },
            etiqueta: zona.etiqueta,
            zona: zona.valor,
        });
        setPanel(null);
    }

    function quitarFiltros() {
        setTexto('');
        setBusqueda('');
        setTipo(null);
        setDistancia('todas');
        setPrecio('todos');
    }

    const filtrosActivos = (distancia !== 'todas' ? 1 : 0) + (precio !== 'todos' ? 1 : 0);
    const hayFiltros = busqueda !== '' || tipo !== null || filtrosActivos > 0;

    function dibujarContenido() {
        if (cargando && publicaciones.length === 0) {
            return (
                <View style={styles.estado}>
                    <ActivityIndicator color={colores.rojoMarca} />
                    <Text style={styles.textoEstado}>Buscando bolsas…</Text>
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
        if (publicaciones.length === 0) {
            return hayFiltros ? (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>No encontramos bolsas con esos filtros.</Text>
                    <Boton texto="Quitar filtros" variante="negro" onPress={quitarFiltros} />
                </View>
            ) : (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>Hoy no hay bolsas disponibles. Volvé más tarde.</Text>
                </View>
            );
        }
        return (
            <FlatList
                style={styles.carrusel}
                contentContainerStyle={styles.lista}
                data={publicaciones}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <TarjetaBolsa
                        publicacion={item}
                        favorito={favoritos.includes(item.negocio_id)}
                        onCambioFavorito={(favorito) => cambiarFavorito(item.negocio_id, favorito)}
                    />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
            />
        );
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={['top']}>
            <View style={styles.barraSuperior}>
                <LogoFilo tamano={30} color={colores.rojoMarca} />
                <Pressable style={styles.ubicacion} onPress={() => setPanel('ubicacion')}>
                    <Ionicons name="location-outline" size={16} color={colores.negro} />
                    <Text style={styles.textoUbicacion}>{lugar?.etiqueta ?? 'Elegí tu zona'}</Text>
                    <Ionicons name="chevron-down" size={14} color={colores.negro} />
                </Pressable>
            </View>

            <View style={styles.filaBuscador}>
                <View style={styles.buscador}>
                    <Ionicons name="search" size={20} color={colores.grisTexto} />
                    <TextInput
                        style={styles.campoBuscador}
                        value={texto}
                        onChangeText={setTexto}
                        placeholder="¿Qué querés comer hoy?"
                        placeholderTextColor={colores.grisTexto}
                        returnKeyType="search"
                        autoCorrect={false}
                        maxLength={60}
                    />
                    {texto !== '' && (
                        <Pressable onPress={() => setTexto('')} hitSlop={8} accessibilityLabel="Borrar búsqueda">
                            <Ionicons name="close-circle" size={20} color={colores.grisTexto} />
                        </Pressable>
                    )}
                </View>
                <Pressable
                    style={[styles.botonFiltros, filtrosActivos > 0 && styles.botonFiltrosActivo]}
                    onPress={() => setPanel('filtros')}
                    accessibilityLabel="Filtros"
                >
                    <Ionicons
                        name="options-outline"
                        size={22}
                        color={filtrosActivos > 0 ? colores.blanco : colores.negro}
                    />
                    {filtrosActivos > 0 && <Text style={styles.numeroFiltros}>{filtrosActivos}</Text>}
                </Pressable>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categorias}
                contentContainerStyle={styles.filaCategorias}
            >
                <Pressable style={[styles.chip, tipo === null && styles.chipActivo]} onPress={() => setTipo(null)}>
                    <Text style={[styles.textoChip, tipo === null && styles.textoChipActivo]}>Todo</Text>
                </Pressable>
                {TIPOS.map((opcion) => {
                    const activo = tipo === opcion.valor;
                    return (
                        <Pressable
                            key={opcion.valor}
                            style={[styles.chip, activo && styles.chipActivo]}
                            onPress={() => setTipo(activo ? null : opcion.valor)}
                        >
                            <Text style={[styles.textoChip, activo && styles.textoChipActivo]}>{opcion.etiqueta}</Text>
                        </Pressable>
                    );
                })}
            </ScrollView>

            <View style={styles.encabezado}>
                <Text style={styles.seccion}>{busqueda !== '' ? 'Resultados' : 'Cerca de vos'}</Text>
                {error === '' && (
                    <Text style={styles.cantidad}>
                        {cargando
                            ? 'Buscando…'
                            : publicaciones.length + (publicaciones.length === 1 ? ' bolsa' : ' bolsas') + ' hoy'}
                    </Text>
                )}
            </View>

            {dibujarContenido()}

            <Panel visible={panel === 'ubicacion'} titulo="¿Dónde buscamos?" onCerrar={() => setPanel(null)}>
                <Boton
                    texto="Usar mi ubicación actual"
                    variante="negro"
                    icono="locate-outline"
                    onPress={usarMiUbicacion}
                    cargando={buscandoUbicacion}
                />
                {errorUbicacion !== '' && <Text style={styles.error}>{errorUbicacion}</Text>}
                <Opciones
                    etiqueta="O elegí una zona"
                    opciones={ZONAS}
                    valor={lugar?.zona ?? null}
                    onCambiar={elegirZona}
                />
            </Panel>

            <Panel visible={panel === 'filtros'} titulo="Filtros" onCerrar={() => setPanel(null)}>
                <Opciones
                    etiqueta="Distancia"
                    opciones={DISTANCIAS}
                    valor={distancia}
                    onCambiar={setDistancia}
                    ayuda={lugar === null ? 'Primero elegí dónde buscar, arriba a la derecha.' : undefined}
                />
                <Opciones etiqueta="Precio de la bolsa" opciones={PRECIOS} valor={precio} onCambiar={setPrecio} />
                <Boton texto="Ver bolsas" variante="rojo" onPress={() => setPanel(null)} />
                {filtrosActivos > 0 && (
                    <Pressable
                        style={styles.quitar}
                        onPress={() => {
                            setDistancia('todas');
                            setPrecio('todos');
                        }}
                    >
                        <Text style={styles.textoQuitar}>Quitar filtros</Text>
                    </Pressable>
                )}
            </Panel>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
    },
    barraSuperior: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    ubicacion: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colores.grisClaro,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    textoUbicacion: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
    },
    filaBuscador: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 16,
    },
    buscador: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 16,
    },
    campoBuscador: {
        flex: 1,
        height: '100%',
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.negro,
    },
    botonFiltros: {
        width: 52,
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botonFiltrosActivo: {
        backgroundColor: colores.negro,
    },
    numeroFiltros: {
        position: 'absolute',
        top: 6,
        right: 6,
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        overflow: 'hidden',
        backgroundColor: colores.rojoMarca,
        color: colores.blanco,
        fontFamily: fuentes.textoSemi,
        fontSize: 11,
        lineHeight: 18,
        textAlign: 'center',
    },
    categorias: {
        flexGrow: 0,
        marginTop: 14,
        marginHorizontal: -20,
    },
    filaCategorias: {
        gap: 8,
        paddingHorizontal: 20,
    },
    chip: {
        borderRadius: 999,
        borderWidth: 1,
        borderColor: colores.grisLinea,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    chipActivo: {
        backgroundColor: colores.negro,
        borderColor: colores.negro,
    },
    textoChip: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.negro,
    },
    textoChipActivo: {
        color: colores.blanco,
    },
    encabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginTop: 24,
        marginBottom: 12,
    },
    seccion: {
        fontFamily: fuentes.titulo,
        fontSize: 24,
        letterSpacing: -1,
        color: colores.negro,
    },
    cantidad: {
        fontFamily: fuentes.texto,
        fontSize: 13,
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
    carrusel: {
        flexGrow: 0,
    },
    lista: {
        gap: 14,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.rojoMarca,
    },
    quitar: {
        alignItems: 'center',
        paddingVertical: 6,
    },
    textoQuitar: {
        fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.rojoMarca,
    },
});
