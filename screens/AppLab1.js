import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function App() {
  const [foodPrice, setFoodPrice] = useState(0);
  const [drinkPrice, setDrinkPrice] = useState(0);
  const [total, setTotal] = useState("");

  const calculateTotal = () => {
    const sum = foodPrice + drinkPrice;
    setTotal(sum.toString());
  };

  const RadioItem = ({ label, value }) => (
    <TouchableOpacity
      style={styles.radioContainer}
      onPress={() => setFoodPrice(value)}
    >
      <View style={styles.outerCircle}>
        {foodPrice === value && <View style={styles.innerCircle} />}
      </View>
      <Text>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Calculator</Text>

      {/* Food Selection */}
      <Text style={styles.label}>Select Food:</Text>

      <RadioItem label="Burger ($5)" value={5} />
      <RadioItem label="Pizza ($8)" value={8} />
      <RadioItem label="Chicken ($6)" value={6} />

      {/* Drink Selection */}
      <Text style={styles.label}>Select Drink:</Text>

      <Picker
        selectedValue={drinkPrice}
        onValueChange={(itemValue) =>
          setDrinkPrice(Number(itemValue))
        }
        style={styles.picker}
      >
        <Picker.Item label="Select Drink" value={0} />
        <Picker.Item label="Cola ($2)" value={2} />
        <Picker.Item label="Juice ($3)" value={3} />
        <Picker.Item label="Water ($1)" value={1} />
      </Picker>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={calculateTotal}>
        <Text style={styles.buttonText}>CALCULATE TOTAL</Text>
      </TouchableOpacity>

      {/* Total Output */}
      <Text style={styles.label}>Total Price:</Text>
      <TextInput
        style={styles.input}
        value={total}
        editable={false}
        placeholder="0"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 60
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20
  },
  label: {
    marginTop: 15,
    fontSize: 16
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5
  },
  outerCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10
  },
  innerCircle: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "#000"
  },
  picker: {
    marginTop: 5
  },
  button: {
    backgroundColor: "#2e86de",
    padding: 12,
    marginTop: 20,
    alignItems: "center",
    borderRadius: 5
  },
  buttonText: {
    color: "white",
    fontWeight: "bold"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 5
  }
});