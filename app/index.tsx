import { StatusBar, SafeAreaView, View, Text, Image, StyleSheet } from "react-native"
import { Button } from "../components/button"
import { router } from "expo-router"

const Screen = () => {
    const handlePressButton = () => {
        //router.push('/home')
    }

    return(
        <SafeAreaView style={styles.container}>
            <Image 
                style={styles.logo}
                source={require('../assets/splash.png')}
                resizeMode="cover"
            />
            <View style={styles.titleArea}>
                <Text style={styles.title}>Loja do fulano</Text>
                <Text style={styles.subtitle}>Aqui você encontra tudo oque desejar</Text>
            </View>
            <Button 
                label="Ir as compras"
                onPress={handlePressButton}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: StatusBar.currentHeight || 0
    },
    logo: {
        width: 250,
        height: 250,
        marginBottom: 15
    },
    titleArea: {
        marginBottom: 20
    },
    title: {
        marginBottom: 10,
        fontSize: 26,
        fontWeight: 'bold'
    },
    subtitle: {
        fontSize: 15
    }
})

export default Screen