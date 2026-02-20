import { createContext, useContext, useState, useEffect } from "react";
import { ScrollView ,View , Text, Button, FlatList } from "react-native"

const User = () => {
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                const result = await response.json();
                setUser(result);
            } catch (err) {
                setError;
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [])

    return (
        <>
        <ScrollView>
            <Text>User</Text>
            <FlatList
                data={user}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={{ padding: 10, borderBottomWidth: 1 }}>
                        <Text>{item.name}</Text>
                    </View>
                )}
            />
        </ScrollView>
        </>
    )

}

export default User;