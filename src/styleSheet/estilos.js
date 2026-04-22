import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#FEF5E7',
    },

    // Cabecalho
    cabecalho: {
        backgroundColor: '#CA6F1E',
        paddingTop: 30,
        paddingBottom: 15,
        alignItems: 'center',
    },
    cabSubtitulo: {
        color: '#FDEBD0',
        fontSize: 12,
    },
    cabTitulo: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },

    // Conteudo
    conteudo: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 20,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#784212',
        marginBottom: 15,
    },
    imagemContainer: {
        borderWidth: 2,
        borderColor: '#CA6F1E',
        marginBottom: 15,
        borderRadius: 8,
        overflow: 'hidden',
    },
    imagem: {
        width: 220,
        height: 220,
        resizeMode: 'contain',
    },
    input: {
        width: '80%',
        height: 45,
        borderWidth: 1.5,
        borderColor: '#CA6F1E',
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        fontSize: 16,
        marginBottom: 10,
        borderRadius: 8,
    },
    botaoVerificar: {
        backgroundColor: '#1E8449',
        paddingVertical: 10,
        paddingHorizontal: 35,
        borderRadius: 25,
        marginBottom: 8,
        alignItems: 'center',
    },
    botaoProximo: {
        backgroundColor: '#1A5276',
        paddingVertical: 10,
        paddingHorizontal: 35,
        borderRadius: 25,
        alignItems: 'center',
    },
    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    mensagem: {
        fontSize: 18,
        fontWeight: 'bold',
        marginVertical: 8,
        color: '#2C3E50',
    },

    // Rodape
    rodape: {
        backgroundColor: '#784212',
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
    rodapeTexto: {
        color: '#FAD7A0',
        fontSize: 13,
    },
});

export { estilos };
