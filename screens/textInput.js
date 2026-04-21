import React, { useState } from 'react';

import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {

const [text, setText] = useState('');

const [result, setResult] = useState('');

function handleSubmit() {

setResult(text);

}

return (

<View style={styles.container}>

<TextInput

style={styles.input}

placeholder="Enter text here"

onChangeText={setText}

value={text}

/>

<Button

title="Submit"

onPress={handleSubmit}

/>

{/* Output View */}

<View style={styles.outputBox}>

<Text style={styles.outputText}>

You entered: {result}

</Text>

</View>

</View>

);

}

const styles = StyleSheet.create({

container: {

flex: 1,

justifyContent: 'center',

padding: 20

},

input: {

height: 40,

borderWidth: 1,

borderColor: "gray",

marginBottom: 10,

padding: 10

},

outputBox: {

marginTop: 20,

padding: 15,

borderWidth: 1,

borderColor: "black",

backgroundColor: "whitesmoke"

},

outputText: {

fontSize: 16,

fontWeight: "bold"

}

});

