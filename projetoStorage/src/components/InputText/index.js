import styles from './styles'
import { TextInput, Text, View } from 'react-native';

export default function InputText ({ text, placeholder, value, onChangeText }){ 
    return(
        <View style={styles.container}> 
            {text && <Text style={styles.text}>{text}</Text>} 
            <View style={styles.inputContainer}> 
                <TextInput
                    style={styles.textInput}
                    placeholder={placeholder}
                    
                    placeholderTextColor={"#999999"}
                    value={value}
                    onChangeText={onChangeText}
                />

            </View>
      </View>
    )}