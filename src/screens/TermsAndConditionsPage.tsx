import React, { useContext } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { v4 as uuidv4 } from 'uuid';
import { ThemeContext } from '../../App';
import CustomHeader from '../components/Header/CustomHeader';
import { LEGAL_TEXT } from '../constants/Legal.constants';
import PatternBackground from '../styles/PatternBackground';
import { TandCPatterStyle } from '../styles/PatternsStyles';
import { COLORS } from '../styles/Themes';

const TermsAndConditionsPage = () => {
  const { isDarkTheme } = useContext(ThemeContext);
  const colorScheme = isDarkTheme ? 'dark' : 'light';
  const colors = COLORS[colorScheme ?? 'dark'];
  return (
    <>
      <CustomHeader
        title="Terms & Condtions"
        style={{ backgroundColor: TandCPatterStyle.backgroundColor }}
        onProfilePress={() => {}}
      />
      <PatternBackground
        backgroundColor={TandCPatterStyle.backgroundColor}
        patternColor={TandCPatterStyle.patternColor}
        patternType={TandCPatterStyle.patternType}
        patternOpacity={TandCPatterStyle.patternOpacity}
        patternSize={TandCPatterStyle.patternSize}
        randomSizes={TandCPatterStyle.randomSizes}
        style={styles.backgroundContainer}
      >
        <View style={styles.topSection}>
          <Text
            variant="bodyMedium"
            style={[{ color: colors.secondary }, styles.lastUpdated]}
          >
            {LEGAL_TEXT.terms.lastUpdated}
          </Text>
        </View>
        <ScrollView contentContainerStyle={styles.container}>
          {LEGAL_TEXT.terms.sections.map((section, _index) => (
            <Card style={styles.card}>
              <Card.Content>
                <View key={uuidv4()} style={styles.section}>
                  <Text style={styles.sectionTitle} key={uuidv4()}>
                    {section.title}
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={styles.sectionContent}
                    key={uuidv4()}
                  >
                    {section.content}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </ScrollView>
      </PatternBackground>
    </>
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
    fontSize: responsiveFontSize(2.5),
    marginHorizontal: 15,
    // marginBottom: 20,
  },
  topSection: { padding: 10, marginBottom: 10 },
  section: {
    marginBottom: 5,
    padding: 5,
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
    marginVertical: 5,
  },
  backgroundContainer: {
    flex: 1,
  },
});
