import { StyleSheet, Text, View, Button, Platform, Pressable } from
'react-native';

import { useState } from 'react';

export default function App() {

const [selectedHobby, setSelectedHobby] = useState("");

function handleClick() {

let message =

selectedHobby === ""

? "No hobby selected"

: "Your hobby is: " + selectedHobby;

if (Platform.OS === "web") {

alert(message);

} else {

import('react-native').then(({ Alert }) =>

Alert.alert("Hobby", message)

);

}

}

return (

<View style={styles.container}>

{/* Eating */}

<Pressable

style={styles.section}

onPress={() => setSelectedHobby("Eating")}

>

<View style={styles.radio}>

{selectedHobby === "Eating" && <View style={styles.radioInside} />}

</View>

<Text style={styles.paragraph}>

Eating

</Text>

</Pressable>

{/* Gardening */}

<Pressable

style={styles.section}

onPress={() => setSelectedHobby("Gardening")}

>

<View style={styles.radio}>

{selectedHobby === "Gardening" && <View style={styles.radioInside} />}

</View>

<Text style={styles.paragraph}>

Gardening

</Text>

</Pressable>

{/* Swimming */}

<Pressable

style={styles.section}

onPress={() => setSelectedHobby("Swimming")}

>

<View style={styles.radio}>

{selectedHobby === "Swimming" && <View style={styles.radioInside} />}

</View>

<Text style={styles.paragraph}>

Swimming

</Text>

</Pressable>

<View style={styles.section}>

<Button

title="Click"

onPress={handleClick}

/>

</View>

</View>

);

}
const styles = StyleSheet.create({

container: {

flex: 1,

marginHorizontal: 16,

marginVertical: 32,

backgroundColor: "whitesmoke"

},

section: {

flexDirection: 'row',

alignItems: 'center',

marginBottom: 15

},

paragraph: {

fontSize: 15,

color: 'turquoise',

fontWeight: 'bold',

marginLeft: 10

},

radio: {

height: 20,

width: 20,

borderRadius: 10,

borderWidth: 2,

borderColor: "black",

alignItems: "center",

justifyContent: "center"

},

radioInside: {

height: 10,

width: 10,

borderRadius: 5,

backgroundColor: "black"

}

});