import { StyleSheet, Text, View } from 'react-native';

export const FormScreen = () => (
  <View style={styles.screen}>
    <Text style={styles.screenText}>Form Screen</Text>
  </View>
);
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  screenText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
