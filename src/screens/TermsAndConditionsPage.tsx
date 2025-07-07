import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { LEGAL_TEXT } from '../constants/legal.constants';

const TermsAndConditionsPage = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="titleLarge" style={styles.pageTitle}>
        Terms and Conditions
      </Text>

      <Text variant="bodyMedium" style={styles.lastUpdated}>
        {LEGAL_TEXT.terms.lastUpdated}s
      </Text>

      {LEGAL_TEXT.terms.sections.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text variant="bodyMedium" style={styles.sectionContent}>
            {section.content}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default TermsAndConditionsPage;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  pageTitle: {
    fontSize: 24,
    marginBottom: 10,
  },
  lastUpdated: {
    fontSize: 12,
    marginBottom: 20,
    color: 'gray',
  },
  section: {
    marginBottom: 15,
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
});
