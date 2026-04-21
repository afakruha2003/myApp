import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  TextInput,
  Pressable
} from 'react-native';

export default function App() {

  const [likes, setLikes] = useState(0);
  const [name, setName] = useState('');

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d' }}
      style={styles.background}
    >
      <ScrollView contentContainerStyle={styles.container}>

        {/* ABOUT ME SECTION */}
        <View style={styles.card}>
          <Text style={styles.title}> About Me</Text>

          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2922/2922561.png' }}
            style={styles.image}
          />

          <Text style={styles.text}>
            Hello! My name is {name ? name : "Raha"}.
          </Text>

          <Text style={styles.text}>
            I am a Software Engineering student who loves building mobile apps 🚀
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your name..."
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* RECIPE SECTION */}
        <View style={styles.card}>
          <Text style={styles.title}>🥇 Best Recipe in Gaziantep</Text>
          <Text style={styles.subtitle}>Gaziantep Baklava 🍯</Text>

          <Image
            source={require('./assets/baklava.jpg')}
            style={styles.recipeImage}
          />

          <Text style={styles.text}>
            Ingredients:
          </Text>

          <Text style={styles.text}>
            • Thin phyllo dough{'\n'}
            • Pistachios 🌿{'\n'}
            • Butter 🧈{'\n'}
            • Sugar syrup 🍯
          </Text>

          <Text style={styles.text}>
            Steps:
          </Text>

          <Text style={styles.text}>
            1. Layer the dough with butter.{'\n'}
            2. Add crushed pistachios.{'\n'}
            3. Bake until golden brown.{'\n'}
            4. Pour hot syrup over it.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: pressed ? '#c0392b' : '#e74c3c' }
            ]}
            onPress={() => setLikes(prev => prev + 1)}
          >
            <Text style={styles.buttonText}>
              ❤️ Like Recipe ({likes})
            </Text>
          </Pressable>

        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 10,
  },
  recipeImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
  },
  button: {
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
