export function enmascararDestino(canal: string, destino: string): string {
    if (canal === 'sms') {
        return '**** **' + destino.slice(-2);
    }
    const [usuario, dominio] = destino.split('@');
    if (!dominio){
        return destino;
    }
    return usuario.slice(0,1) + '***@' + dominio;
}

