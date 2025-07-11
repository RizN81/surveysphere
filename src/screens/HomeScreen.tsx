import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';

const HomeScreen = () => {
  const { colors } = useTheme();
  console.log(colors);
  return (
    <View style={[{ backgroundColor: colors.background }, styles.container]}>
      <Text style={[{ color: colors.text }, styles.text]}>
        Welcome to the Home Screen!
      </Text>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center', // centers horizontally
    justifyContent: 'center', // centers vertically
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
});
