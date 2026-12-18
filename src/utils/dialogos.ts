import { Alert, Platform } from 'react-native';

export function confirmar(titulo: string, mensaje: string, textoSi: string): Promise<boolean> {
    if (Platform.OS === 'web') {
        return Promise.resolve(window.confirm(titulo + '\n\n' + mensaje));
    }
    return new Promise((resolver) => {
        Alert.alert(titulo, mensaje, [
            { text: 'No', style: 'cancel', onPress: () => resolver(false) },
            { text: textoSi, style: 'destructive', onPress: () => resolver(true) },
        ]);
    });
}

export function avisar(titulo: string, mensaje: string): void {
    if (Platform.OS === 'web') {
        window.alert(titulo + '\n\n' + mensaje);
        return;
    }
    Alert.alert(titulo, mensaje);
}
