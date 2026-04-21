import { StyleSheet, Text, View, Button, Platform } from 'react-native';

import { useState } from 'react';

import Checkbox from 'expo-checkbox';

export default function App() {

const [eating, setEating] = useState(false);

const [gardening, setGardening] = useState(false);

const [swimming, setSwimming] = useState(false);

function handleClick() {

const hobbies = [];

if (eating) hobbies.push("Eating");

if (gardening) hobbies.push("Gardening");

if (swimming) hobbies.push("Swimming");

let message =

hobbies.length === 0

? "No hobbies selected"

: "Your hobbies are: " + hobbies.join(", ");

// Works on both Mobile and Web

if (Platform.OS === "web") {

alert(message);

} else {

import('react-native').then(({ Alert }) =>

Alert.alert("Hobbies", message)

);

}

    }
return (

<View style={styles.container}>

<View style={styles.section}>

<Checkbox

style={styles.checkbox}

value={eating}

onValueChange={setEating}

/>

<Text style={styles.paragraph}>Eating</Text>

</View>

<View style={styles.section}>

<Checkbox

style={styles.checkbox}

value={gardening}

onValueChange={setGardening}

/>

<Text style={styles.paragraph}>Gardening</Text>

</View>

<View style={styles.section}>

<Checkbox

style={styles.checkbox}

value={swimming}

onValueChange={setSwimming}

/>

<Text style={styles.paragraph}>Swimming</Text>

</View>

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

marginBottom: 10

},

paragraph: {

fontSize: 15,

color: 'turquoise',

fontWeight: 'bold',

},

checkbox: {

margin: 8,

},

});