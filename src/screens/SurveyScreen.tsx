import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { SurveysPatterStyle } from '../styles/PatternsStyles';

export const SurveyScreen = () => (
  <>
    <CustomHeader
      title="Surveys"
      style={{ backgroundColor: SurveysPatterStyle.backgroundColor }}
      onProfilePress={() => {}}
    />
    <PatternBackground
      backgroundColor={SurveysPatterStyle.backgroundColor}
      patternColor={SurveysPatterStyle.patternColor}
      patternType={SurveysPatterStyle.patternType}
      patternOpacity={SurveysPatterStyle.patternOpacity}
      patternSize={SurveysPatterStyle.patternSize}
      randomSizes={SurveysPatterStyle.randomSizes}
      style={styles.backgroundContainer}
    >
      <View style={styles.screen}>
        <Text style={styles.screenText}>Surveys Screen</Text>
      </View>
    </PatternBackground>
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
  backgroundContainer: {
    flex: 1,
  },
});
