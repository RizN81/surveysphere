import React, { useContext } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { ThemeContext } from '../../App';
import { LEGAL_TEXT } from '../constants/Legal.constants';
import { COLORS } from '../styles/Themes';

const TermsAndConditionsPage = () => {
  const { isDarkTheme } = useContext(ThemeContext);
  const colorScheme = isDarkTheme ? 'dark' : 'light';
  const colors = COLORS[colorScheme ?? 'dark'];
  return (
    <ScrollView
      contentContainerStyle={[
        { backgroundColor: colors.drawerBackground },
        styles.container,
      ]}
    >
      <Text
        variant="headlineMedium"
        style={[{ color: colors.secondary }, styles.pageTitle]}
      >
        Terms and Conditions
      </Text>

      <Text
        variant="labelSmall"
        style={[{ color: colors.secondary }, styles.lastUpdated]}
      >
        {LEGAL_TEXT.terms.lastUpdated}
      </Text>

      {LEGAL_TEXT.terms.sections.map((section, index) => (
        <Card style={styles.card}>
          <Card.Content>
            <View key={index} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text variant="bodyMedium" style={styles.sectionContent}>
                {section.content}
              </Text>
            </View>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
};

export default TermsAndConditionsPage;

const styles = StyleSheet.create({
  container: {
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
});
