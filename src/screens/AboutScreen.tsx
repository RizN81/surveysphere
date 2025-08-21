import { StyleSheet, Text, View } from 'react-native';
import CustomHeader from '../components/Header/CustomHeader';
import { AttributionPatterStyle } from '../styles/PatternsStyles';

export const AboutScreen = () => (
  <>
    <CustomHeader
      title="Attribution"
      style={{ backgroundColor: AttributionPatterStyle.backgroundColor }}
      onProfilePress={() => {}}
    />
    <View style={styles.screen}>
      <Text style={styles.screenText}>About Screen</Text>
    </View>
  </>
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
