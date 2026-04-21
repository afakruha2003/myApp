# MyApp

A React Native application showcasing various UI components and book management functionality.

## Description

This Expo-based React Native app demonstrates different UI components and screens, including book listings with quantity management, checkboxes, radio buttons, and text inputs. It appears to be a collection of homework assignments or lab exercises.

## Features

- Book catalog with images, titles, authors, prices, and stock
- Quantity management for books
- Various screens demonstrating UI components:
  - Checkboxes
  - Radio buttons
  - Text inputs
  - Picker components
- Cross-platform support (iOS, Android, Web)

## Installation

1. Ensure you have Node.js and npm installed.
2. Install Expo CLI globally:
   ```
   npm install -g @expo/cli
   ```
3. Clone or download this repository.
4. Navigate to the project directory:
   ```
   cd myApp
   ```
5. Install dependencies:
   ```
   npm install
   ```

## Usage

1. Start the Expo development server:
   ```
   npm start
   ```
2. Use the Expo Go app on your mobile device to scan the QR code, or run on an emulator/simulator.
3. For web:
   ```
   npm run web
   ```
4. For Android:
   ```
   npm run android
   ```
5. For iOS:
   ```
   npm run ios
   ```

## Technologies Used

- React Native
- Expo
- React Native Paper (for UI components)
- React Native Vector Icons
- Expo Checkbox
- Expo Radio Button
- React Native Picker

## Project Structure

- `App.js`: Main app component with book catalog
- `screens/`: Various screen components for different functionalities
  - `AppHW2.js`, `AppHW3.js`: Homework assignments
  - `AppLab1.js`, `AppLab2.js`: Lab exercises
  - `checkbox.js`: Checkbox component demo
  - `radioButton.js`: Radio button component demo
  - `textInput.js`: Text input component demo
- `Components/`: Reusable components
  - `bookCard.js`: Book card component
- `assets/`: Images and assets

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.