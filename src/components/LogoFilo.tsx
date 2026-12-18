import { StyleSheet, Text, View } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

type LogoFiloProps = {
    tamano: number;
    color?: string;
};

export function LogoFilo({ tamano, color = colores.blanco }: LogoFiloProps) {
    return (
        <View style={styles.logo}>
            <Text
                style={[
                    styles.nombre,
                    {
                        color,
                        fontSize: tamano,
                        letterSpacing: tamano * -0.04,
                        paddingRight: tamano * 0.08,
                    },
                ]}
            >
                Filo
            </Text>
            <Text
                style={[
                    styles.registrado,
                    {
                        color,
                        fontSize: tamano * 0.17,
                        marginLeft: tamano * -0.04,
                        marginBottom: tamano * 0.19,
                    },
                ]}
            >
                ®
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    logo: {
        flexDirection: 'row',
        alignItems: 'flex-end',
    },
    nombre: {
        fontFamily: fuentes.titulo,
    },
    registrado: {
        fontFamily: fuentes.textoBold,
    },
});
