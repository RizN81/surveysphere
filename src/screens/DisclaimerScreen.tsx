import React, { useContext } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { ThemeContext } from '../../App';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { DisclaimerPatterStyle } from '../styles/PatternsStyles';
import { COLORS } from '../styles/Themes';

export const DisclaimerScreen = () => {
  const { isDarkTheme } = useContext(ThemeContext);
  const colorScheme = isDarkTheme ? 'dark' : 'light';
  const colors = COLORS[colorScheme ?? 'dark'];
  return (
    <>
      <CustomHeader
        title="Disclaimer"
        style={{ backgroundColor: DisclaimerPatterStyle.backgroundColor }}
        onProfilePress={() => {}}
      />
      <PatternBackground
        backgroundColor={DisclaimerPatterStyle.backgroundColor}
        patternColor={DisclaimerPatterStyle.patternColor}
        patternType={DisclaimerPatterStyle.patternType}
        patternOpacity={DisclaimerPatterStyle.patternOpacity}
        patternSize={DisclaimerPatterStyle.patternSize}
        randomSizes={DisclaimerPatterStyle.randomSizes}
        style={styles.backgroundContainer}
      >
        <ScrollView contentContainerStyle={[styles.container]}>
          <Card>
            <Card.Content>
              <Text
                variant="bodyMedium"
                style={[{ color: colors.secondary }, styles.sectionContent]}
              >
                The surveys available in this app are for informational,
                educational, and research purposes only. Some content is
                publicly sourced or AI-generated and may not reflect the views
                of the app creators.
              </Text>
              <Text
                variant="bodyMedium"
                style={[{ color: colors.secondary }, styles.sectionContent]}
              >
                Users are advised to exercise their own judgment while
                submitting or interpreting responses. This app and its
                developers are not liable for any decisions or actions taken
                based on survey content.
              </Text>
              <Text
                variant="bodyMedium"
                style={[{ color: colors.secondary }, styles.sectionContent]}
              >
                By continuing to use this app, you agree to this disclaimer.
              </Text>
            </Card.Content>
          </Card>
        </ScrollView>
      </PatternBackground>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    height: '100%',
    padding: 20,
    // backgroundColor: '#FFFFFF',
  },
  pageTitle: {
    fontSize: 24,
    marginBottom: 10,
  },
  lastUpdated: {
    fontSize: 12,
    marginBottom: 20,
  },
  section: {
    marginBottom: 15,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    marginVertical: 10,
  },
  backgroundContainer: {
    flex: 1,
  },
});
