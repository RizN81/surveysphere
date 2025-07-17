import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import CustomButton from '../components/Buttons/CustomButton';

const HomeScreen = () => {
  const { colors } = useTheme();
  return (
    <View style={[{ backgroundColor: colors.background }, styles.container]}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <CustomButton
          title="DOWNLOAD"
          backgroundColor="#e96e87"
          icon="arrow-down"
          onPress={() => Alert.alert('Download!')}
        />
        <CustomButton
          title="UPLOAD"
          backgroundColor="#4fc3f7"
          icon="arrow-up"
          onPress={() => Alert.alert('Upload!')}
        />
      </View>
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
