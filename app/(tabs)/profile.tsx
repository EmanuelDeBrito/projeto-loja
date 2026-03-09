import { StatusBar, SafeAreaView, View, Text, Image, StyleSheet } from "react-native"

const Screen = () => {
    return(
        <SafeAreaView style={styles.container}>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0
    }
})

export default Screen