import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    componentContainer: {
        marginBottom: 20,
        width: '100%',
    },
    labelText: {
        color: '#E0E0E0',
        fontSize: 16,
        fontFamily: 'Roboto_500Medium',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#4A4A4A',
    },
    textInput: {
        flex: 1,
        color: '#FFFFFF',
        paddingVertical: 12,
        paddingLeft: 15,
        fontSize: 16,
        fontFamily: 'Roboto_400Regular',
        borderRadius: 10
    },
    eyeIconTouchable: {
        padding: 12,
    },

    
    forgotPasswordTouchable: {
        marginTop: 12,         
        alignSelf: 'flex-end', 
    },
    
    forgotPasswordLinkText: {
        color: '#007AFF', 
        fontSize: 14,
        fontFamily: 'Roboto_400Regular', 
    }
});

export default styles;