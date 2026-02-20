import { createContext, useContext, useState } from "react";
import {View , Text, Button } from "react-native"

const moods ={
    happy: "i am happy",
    sad: "i am sad"
}

const MoodContext = createContext();

const MoodScreen = () => {
    const [moodchange, setMoodchange] = useState(null)

    return (
        <>
        <MoodContext.Provider value={moodchange}>
            <MoodEmoji/>
            <View>
            <Button title="Happy Button" onPress={() => setMoodchange(moods.happy)}/>
            <Button title="Sad Button" onPress={() => setMoodchange(moods.sad)}/>
                
            </View>
        </MoodContext.Provider>
        </>
    )
}

function MoodEmoji () {
    const mood = useContext(MoodContext);

    return <Text>{mood}</Text>
}

export default MoodScreen;