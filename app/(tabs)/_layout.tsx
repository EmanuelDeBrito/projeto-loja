import { Tabs } from "expo-router"
import FontAwesome from '@expo/vector-icons/FontAwesome'

const TabLayout = () => {
    return(
        <Tabs screenOptions={{ tabBarActiveTintColor: '#00F' }}>
            <Tabs.Screen 
                name="home"
                options={{ 
                    title: "Início",
                    tabBarIcon: ({ color }) => <FontAwesome name="home" color={color} size={28} />
                }}
            />
            <Tabs.Screen 
                name="categories"
                options={{ 
                    title: "Categorias",
                    tabBarIcon: ({ color }) => <FontAwesome name="archive" color={color} size={28} />
                }}
            />
            <Tabs.Screen 
                name="profile"
                options={{ 
                    title: "Meu Perfil",
                    tabBarIcon: ({ color }) => <FontAwesome name="user" color={color} size={28} />
                }}
            />
        </Tabs>
    )
}

export default TabLayout