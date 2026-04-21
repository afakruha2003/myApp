import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity
} from "react-native";

export default function App() {

  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Cracking The Coding Interview",
      author: "John",
      price: 50,
      image:require('./assets/5.jpg') ,
      quantity: 0,
    },
    {
      id: 2,
      title: "The Pragmatic Programmer",
      author: "Bell",
      price: 50,
      image: require('./assets/4.jpg'),
      quantity: 0,
    },
    {
      id: 3,
      title: "Programming for Beginner",
      author: "Alexander",
      price: 50,
      image: require('./assets/3.jpg'),
      quantity: 0,
    },
    {
      id: 4,
      title: "Computer Programming",
      author: "Mike",
      price: 50,
      image: require('./assets/2.jpg'),
      quantity: 0,
    },
    {
      id: 5,
      title: "Coding for Kid Python",
      author: "Charlies",
      price: 50,
      image: require('./assets/book1.jpg'),
      quantity: 0,
    },
  ]);

  const increase = (id) => {
    setBooks(books.map(book =>
      book.id === id ? { ...book, quantity: book.quantity + 1 } : book
    ));
  };

  const decrease = (id) => {
    setBooks(books.map(book =>
      book.id === id && book.quantity > 0
        ? { ...book, quantity: book.quantity - 1 }
        : book
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {books.map(book => (
          <View key={book.id} style={styles.card}>
            
            <Image source={ book.image } style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.title}>{book.title}</Text>
              <Text style={styles.author}>{book.author}</Text>
              <Text style={styles.price}>USD {book.price}</Text>

              <View style={styles.counter}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => decrease(book.id)}
                >
                  <Text style={styles.buttonText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>{book.quantity}</Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() => increase(book.id)}
                >
                  <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    margin: 10,
    borderRadius: 15,
    padding: 10,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 110,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  author: {
    fontSize: 14,
    color: "gray",
  },
  price: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2a9d8f",
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#e76f51",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  quantity: {
    marginHorizontal: 15,
    fontSize: 16,
    fontWeight: "bold",
  },
});