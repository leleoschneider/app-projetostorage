import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#121212', 
   
    },
 
    criarPost: {
        padding: 16,
        
    },

    postTitulo: {
        fontSize: 20, 
        fontWeight: 'bold',
        color: '#E0E0E0', 
        marginBottom: 15,
        
    },
    
    textoPost: {
        backgroundColor: '#1E1E1E', 
        color: '#FFFFFF',
        borderRadius: 10, 
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 16,
        minHeight: 100, 
        textAlignVertical: 'top',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#333333', 
    },
    
    listaFeed: {
        flex: 1,
    },

    feedVazio: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#888888', 
    },
});

export default styles;