import { StyleSheet, View, Button, Text } from 'react-native';

import React, {useState} from 'react';

export default function Appw3() {

const [count, setCount] = useState(0);

function handleClick() {

setCount(prevCount => prevCount + 1);

}

return (

<View style={styles.container}>

<Text style={styles.text}>

React fundamentals - State
</Text>

<Text style={styles.text}>
You pressed me {count} times
</Text>

<Button title="Press Me" onPress={handleClick}/>

</View>

);

}

const styles = StyleSheet.create({

container: {

flex: 1,

backgroundColor: 'plum',

padding: 10,

justifyContent: 'center',

alignItems: 'center',

},

text: {

fontSize: 18,

marginBottom: 20,

},

});