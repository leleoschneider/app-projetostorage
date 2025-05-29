import styles from './styles'
import { TextInput, Text, View } from 'react-native';

export default function InputText ({ text, placeholder }){
    return(
   <View style={styles.container}>
    <Text style={styles.text}>{text}</Text>
    <View style={styles.textcontainer}>
        <TextInput style={styles.textinput} placeholder={placeholder}  placeholderTextColor={"#cccc"}></TextInput>
    </View>
    </View>
    );
}