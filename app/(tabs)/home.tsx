import { SafeAreaView, StatusBar, FlatList, StyleSheet } from "react-native"
import { getAllProducts } from "../../services/product"
import { ProductItem } from "../../components/product-item"

const Screen = () => {
    const products = getAllProducts()

    return(
        <SafeAreaView style={styles.container}>
            <FlatList 
                style={styles.productsList}
                data={products}
                renderItem={({ item }) => 
                    <ProductItem 
                        id={item.id}
                        idCategory={item.idCategory}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                        price={item.price}
                    />
                }
                keyExtractor={item => item.id.toString()}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0
    },
    productsList: {
        flex: 1,
        gap: 20,
        width: '100%',
        padding: 20
    }
})

export default Screen