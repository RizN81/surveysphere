import React, { useContext } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { ThemeContext } from '../../App';
import { COLORS } from '../styles/Themes';

export const DisclaimerScreen = () => {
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
        Disclaimer
      </Text>
      <Card>
        <Card.Content>
          <Text
            variant="bodyMedium"
            style={[{ color: colors.secondary }, styles.sectionContent]}
          >
            The surveys available in this app are for informational,
            educational, and research purposes only. Some content is publicly
            sourced or AI-generated and may not reflect the views of the app
            creators.
          </Text>
          <Text
            variant="bodyMedium"
            style={[{ color: colors.secondary }, styles.sectionContent]}
          >
            Users are advised to exercise their own judgment while submitting or
            interpreting responses. This app and its developers are not liable
            for any decisions or actions taken based on survey content.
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
});
