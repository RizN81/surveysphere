import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { SettingsPatterStyle } from '../styles/PatternsStyles';

export const SettingsScreen = () => (
  <>
    <CustomHeader
      title="Settings"
      style={{ backgroundColor: SettingsPatterStyle.backgroundColor }}
      onProfilePress={() => {}}
    />
    <SafeAreaView style={styles.safeArea}>
      {/* Headspace-style orange background with dots pattern */}
      <PatternBackground
        backgroundColor={SettingsPatterStyle.backgroundColor}
        patternColor={SettingsPatterStyle.patternColor}
        patternType={SettingsPatterStyle.patternType}
        patternOpacity={SettingsPatterStyle.patternOpacity}
        patternSize={SettingsPatterStyle.patternSize}
        randomSizes={SettingsPatterStyle.randomSizes}
        style={styles.backgroundContainer}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Setting screen</Text>
        </View>
      </PatternBackground>
    </SafeAreaView>
  </>
);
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
  safeArea: {
    flex: 1,
  },
  backgroundContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
  },
  examplesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  exampleBox: {
    width: '48%',
    height: 120,
    margin: '1%',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exampleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
