import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const initialBooks = [
  {
    id: 1,
    title: 'Cracking The Coding Interview',
    author: 'John',
    price: 50,
    stock: 15,
    image: require('./assets/5.jpg'),
    
  },
  {
    id: 2,
    title: 'The Pragmatic Programmer',
    author: 'Bell',
    price: 60,
    stock: 8,
    image: require('./assets/4.jpg'),
    
  },
  {
    id: 3,
    title: 'Programming for Beginner',
    author: 'Alexander',
    price: 40,
    stock: 11,
    image: require('./assets/book1.jpg') ,
    
  },
];

export default function App() {
 
  const [quantities, setQuantities] = useState({ 1: 1, 2: 1, 3: 1 });

  
  function increase(book) {
    setQuantities((prev) => {
      const current = prev[book.id];
      if (current >= book.stock) {
        showAlert('Stok Yetersiz', `Maksimum stok: ${book.stock}`);
        return prev;
      }
      return { ...prev, [book.id]: current + 1 };
    });
  }

 function showAlert(title, message) {
    if (Platform.OS === 'web') {
      alert(`${title}\n${message}`);
    } else {
      Alert.alert(title, message);
    }
 }
  
  function decrease(book) {
    setQuantities((prev) => {
      const current = prev[book.id];
      if (current <= 0) return prev;
      return { ...prev, [book.id]: current - 1 };
    });
  }


  function handleInputChange(book, value) {
    const num = parseInt(value);
    if (isNaN(num) || num < 1) {
      setQuantities((prev) => ({ ...prev, [book.id]: 1 }));
    } else if (num > book.stock) {
      setQuantities((prev) => ({ ...prev, [book.id]: book.stock }));
    } else {
      setQuantities((prev) => ({ ...prev, [book.id]: num }));
    }
  }

  
  

  
  const grandTotal = initialBooks.reduce((sum, book) => {
    return sum + book.price * (quantities[book.id] ?? 0);
  }, 0);

  return (

    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.header}> Online Bookstore</Text>

      {initialBooks.map((book) => (
        <View key={book.id} style={styles.card}>
          
          <Image
            source={ book.image }
            style={styles.image}
            resizeMode="cover"
          />

          
          <View style={styles.info}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>{book.author}</Text>
            <Text style={styles.price}>USD {book.price}</Text>
            <Text style={styles.stock}>Stock: {book.stock}</Text>

           
            <View style={styles.controls}>
              <TouchableOpacity
                style={styles.btn}
                onPress={() => decrease(book)}
              >
                <Text style={styles.btnText}>−</Text>
              </TouchableOpacity>

              
              <TextInput
                style={styles.qtyInput}
                value={String(quantities[book.id])}
                onChangeText={(val) => handleInputChange(book, val)}
                keyboardType="numeric"
                maxLength={2}
              />

              <TouchableOpacity
                style={styles.btn}
                onPress={() => increase(book)}
              >
                <Text style={styles.btnText}>+</Text>
              </TouchableOpacity>
            </View>

            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total: </Text>
              <Text style={styles.totalValue}>
                USD {book.price * quantities[book.id]}
              </Text>
            </View>
          </View>
        </View>
      ))}

      
      <View style={styles.grandTotalBox}>
        <Text style={styles.grandTotalText}>
          Grand Total: USD {grandTotal}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#1A237E',
    letterSpacing: 1,
  },

  
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  
  image: {
    width: 90,
    height: 120,
    borderRadius: 8,
    marginRight: 14,
  },

  
  info: {
    flex: 1,
    justifyContent: 'space-between',
    
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 2,
  },
  author: {
    fontSize: 13,
    color: '#757575',
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 2,
  },
  stock: {
    fontSize: 12,
    color: '#9E9E9E',
    marginBottom: 8,
  },

 
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  btn: {
    width: 32,
    height: 32,
    backgroundColor: '#1565C0',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 22,
  },
  qtyInput: {
    width: 44,
    height: 32,
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 6,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    color: '#212121',
    marginHorizontal: 8,
    backgroundColor: '#FAFAFA',
    
  },

 
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    
  },
  totalLabel: {
    fontSize: 13,
    color: '#546E7A',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1565C0',
  },

  
  grandTotalBox: {
    backgroundColor: '#BBDEFB',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  grandTotalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0D47A1',
    letterSpacing: 0.5,
  },
});
