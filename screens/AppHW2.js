import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';

export default function AppHW2() {
  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.name}>Ruha Kabbani</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Hobbies</Text>
        <Text style={styles.text}>• Coding</Text>
        <Text style={styles.text}>• Reading</Text>
        <Text style={styles.text}>• Artificial Intelligence</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Future Career</Text>
        <Text style={styles.text}>Software Engineer </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Education</Text>
        <Text style={styles.text}>Software Engineering</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E2F',   // خلفية داكنة
    padding: 20,
  },

  header: {
    backgroundColor: '#6C63FF',   // بنفسجي جميل
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },

  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
  },

  card: {
    backgroundColor: '#FFFFFF',  // أبيض للكروت
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginBottom: 8,
  },

  text: {
    fontSize: 16,
    color: '#333333',
  },
});
