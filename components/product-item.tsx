import { View, Pressable, Image, Text, StyleSheet } from "react-native"
import { Link } from "expo-router"
import { ProductType } from "../types/product"

type Props = ProductType

export const ProductItem = ({ id, idCategory, image, title, description, price }: Props) => {
    return(
        <Link 
            href={`/product/${id}`} 
            asChild
        >
            <Pressable style={styles.container}>
                <Image 
                    style={styles.productImage}
                    source={{ uri: image }}
                    resizeMode="cover"
                />
                <View style={styles.infoArea}>
                    <Text style={styles.productTitle}>{title}</Text>
                    <Text style={styles.productDescription}>{description}</Text>
                    <Text style={styles.productPrice}>R$ {price.toFixed(2)}</Text>
                </View>
            </Pressable>
        </Link>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        gap: 20
    },
    productImage: {
        width: 100,
        height: 100,
        backgroundColor: '#CCC',
        borderRadius: 10
    },
    infoArea: {
        flex: 1,
        gap: 10
    },
    productTitle: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    productDescription: {
        color: '#555',
        fontSize: 13
    },
    productPrice: {
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'right'
    }
})