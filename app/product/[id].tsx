import { StatusBar, SafeAreaView, View, ScrollView, Text, Image, StyleSheet } from "react-native"
import { Button } from "../../components/button"
import { router, Stack, useLocalSearchParams } from "expo-router"
import { getProductById } from "../../services/product"

const Screen = () => {
    const { id } = useLocalSearchParams()
    const productId = parseInt(id as string)

    const product = getProductById(productId)

    if(!product) return router.back()

    const handleBuyButton = () => {
        alert('Você comprou o produto: ' + product.title)
    }

    return(
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ title: '' }} />
            <ScrollView>
                <Image 
                    style={styles.productImage}
                    source={{ uri: product.image }}
                    resizeMode="cover"
                />
                <Text style={styles.productTitle}>{product.title}</Text>
                <Text style={styles.productDescription}>{product.description}</Text>
                <View style={styles.productPriceArea}>
                    <Text style={styles.productPrice}>R$ {product.price.toFixed(2)}</Text>
                </View>
            </ScrollView>
            <View style={styles.buttonArea}>
                <Button 
                    label="Clique aqui"
                    onPress={handleBuyButton}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0
    },
    productInfoArea: {
        flex: 1,
        padding: 10
    },
    productImage: {
        width: '100%',
        height: 250,
        marginBottom: 10,
        borderRadius: 10
    },
    productTitle: {
        marginBottom: 10,
        fontSize: 27,
        fontWeight: 'bold'
    },
    productDescription: {
        marginBottom: 20,
        fontSize: 14,
        color: '#555'
    },
    productPriceArea: {
        padding: 10,
        backgroundColor: '#CCC',
        borderRadius: 10
    },
    productPrice: {
        fontSize: 22,
        textAlign: 'center'
    },
    buttonArea: {
        padding: 10
    }
})

export default Screen