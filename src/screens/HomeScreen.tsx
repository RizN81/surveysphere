/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import SlantedButton from '../components/Buttons/SlantedButton';

const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SlantedButton
          title="DOWNLOAD"
          icon="arrow-down"
          onPress={() => console.log('Download pressed')}
        />

        {/* <CustomButton
          title="DOWNLOAD"
          leftColor="#E57373"
          icon="arrow-down"
          iconDirection="right"
          onPress={function (event: GestureResponderEvent): void {
            throw new Error('Function not implemented.');
          }}
        />

        <CustomButton
          icon="cog"
          iconOnly
          leftColor="#4FC3F7"
          iconColor="#fff"
          borderRadius={50}
          onPress={function (event: GestureResponderEvent): void {
            throw new Error('Function not implemented.');
          }}
        />

        <CustomButton
          title="OKAY"
          textColor="#3CB371"
          borderColor="#3CB371"
          borderWidth={1}
          leftColor="#fff"
          showRight={false}
          icon="check"
          iconColor="#3CB371"
          iconDirection="right"
          onPress={function (event: GestureResponderEvent): void {
            throw new Error('Function not implemented.');
          }}
        />

        <CustomButton
          title="MESSAGE"
          textColor="#1ABC9C"
          borderColor="#1ABC9C"
          borderWidth={1}
          leftColor="#fff"
          showRight={false}
          icon="email-outline"
          iconColor="#1ABC9C"
          onPress={function (event: GestureResponderEvent): void {
            throw new Error('Function not implemented.');
          }}
        /> */}
      </View>
    </SafeAreaView>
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
