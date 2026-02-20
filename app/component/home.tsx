import { View, Text, Button, ScrollView } from "react-native";
import { HelloWave } from "@/components/hello-wave";
import { useNavigation } from "@react-navigation/native";
import ModalScreen from "../modal";
import { Link, router } from "expo-router";
import HomeScreen from "../(tabs)";
import { useState } from "react";
import { useRouter } from "expo-router";
import MoodScreen from "./Mood";


const Home = () => {

    return (
        <>
        <ScrollView>
        <View>
            <Text>
                <Link href={"/(tabs)/explore"}>hI
                </Link>
            </Text>
            <Button title="Mood"
            onPress={() => router.push('/component/Mood')}
            />
            <Button title="Explore"
            onPress={() => router.push('/(tabs)/explore')}
            />

            <Button 
            title="User"
            onPress={() => router.push('/component/User')}/>
        </View>
        </ScrollView>
        </>
    )
}


export default Home