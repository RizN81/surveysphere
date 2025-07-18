import React, { useContext } from 'react';
import { Linking, ScrollView, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { ThemeContext } from '../../App';
import CustomHeader from '../components/Header/CustomHeader';
import { AttributionText } from '../constants/Messages';
import PatternBackground from '../styles/PatternBackground';
import {
  AttributionPatterStyle,
  DisclaimerPatterStyle,
} from '../styles/PatternsStyles';
import { COLORS } from '../styles/Themes';

const AttributionPage = () => {
  const openURL = (url: string) => Linking.openURL(url);
  const { isDarkTheme } = useContext(ThemeContext);
  const colorScheme = isDarkTheme ? 'dark' : 'light';
  const colors = COLORS[colorScheme ?? 'dark'];
  return (
    <>
      <CustomHeader
        title="Attribution"
        style={{ backgroundColor: AttributionPatterStyle.backgroundColor }}
        onProfilePress={() => {}}
      />
      <PatternBackground
        backgroundColor={AttributionPatterStyle.backgroundColor}
        patternColor={AttributionPatterStyle.patternColor}
        patternType={AttributionPatterStyle.patternType}
        patternOpacity={AttributionPatterStyle.patternOpacity}
        patternSize={AttributionPatterStyle.patternSize}
        randomSizes={DisclaimerPatterStyle.randomSizes}
        style={styles.backgroundContainer}
      >
        <ScrollView contentContainerStyle={[styles.container]}>
          <Text variant="titleLarge" style={styles.pageTitle}>
            {AttributionText.pageTitle}
          </Text>

          <Text variant="bodyMedium" style={styles.introText}>
            {AttributionText.intro}
          </Text>
          <Text variant="bodyMedium" style={styles.footerText}>
            {AttributionText.lastUpdated}
          </Text>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge" style={styles.cardTitle}>
                {AttributionText.sources.title}
              </Text>
              <Text variant="bodyMedium">
                {AttributionText.sources.description}:{' '}
                {/* <Text
              style={{ color: 'blue' }}
              onPress={() => openURL(AttributionText.sources.links.surveyMonkey.url)}
            >
             {AttributionText.sources.links.surveyMonkey.name}
            </Text>{' '}
            and{' '}
            <Text
              style={{ color: 'blue' }}
              onPress={() => openURL(AttributionText.sources.links.googleForms.url)}
            >
              {AttributionText.sources.links.googleForms.name}
            </Text>
            . */}
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge" style={styles.cardTitle}>
                {AttributionText.aiContent.title}
              </Text>
              <Text variant="bodyMedium">
                {AttributionText.aiContent.description}
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge" style={styles.cardTitle}>
                {AttributionText.userContent.title}
              </Text>
              <Text variant="bodyMedium">
                AttributionText.userContent.description{' '}
                <Text
                  style={styles.link}
                  onPress={() =>
                    openURL(AttributionText.userContent.contactEmail)
                  }
                >
                  contact us
                </Text>
                .
              </Text>
            </Card.Content>
          </Card>
        </ScrollView>
      </PatternBackground>
    </>
  );
};

export default AttributionPage;
const styles = StyleSheet.create({
  container: {
    padding: 20,
    height: '100%',
  },
  pageTitle: {
    fontSize: 24,
    marginBottom: 5,
  },
  introText: {
    marginBottom: 5,
  },
  card: {
    marginVertical: 10,
  },
  cardTitle: {
    marginBottom: 5,
  },
  link: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
  footerText: {
    marginTop: 5,
    fontSize: 12,
  },
  backgroundContainer: {
    flex: 1,
  },
});
