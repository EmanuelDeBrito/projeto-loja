import { Pressable, Text, StyleSheet } from "react-native"

type Props = {
    label: string,
    onPress: () => void
}

export const Button = ({ label, onPress }: Props) => {
    return(
        <Pressable
            style={styles.container}
            onPress={onPress}
        >
            <Text style={styles.buttonText}>{label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 15,
        paddingHorizontal: 30,
        backgroundColor: '#164E85'
    },
    buttonText: {
        color: '#FFF',
        fontSize: 17
    }
})