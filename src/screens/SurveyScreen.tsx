import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SurveyCategory } from '../common/interfaces/Categories';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { SurveysPatterStyle } from '../styles/PatternsStyles';

const [categories, setCategories] = useState<SurveyCategory[]>([]);
const [loading, setLoading] = useState(true);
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
        <View style={styles.container}>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </PatternBackground>
  </>
);

const renderCategory = (item: SurveyCategory) => (
  <View style={styles.categoryItem}>
    <Text style={styles.title}>{item.title}</Text>
    <Text style={styles.description}>{item.description}</Text>
    <Text style={styles.status}>
      Status: {item.isActive ? 'Active' : 'Inactive'}
    </Text>
    <Text style={styles.date}>
      Created: {item.createdAt?.toDate().toLocaleDateString()}
    </Text>
  </View>
);
useEffect(() => {
  setLoading(true);
  const getCategories = async () => {
    // const categories = await SurveyUtils.fetchSurveyCategories();

    setLoading(false);
  };
  getCategories();
}, []);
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
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  categoryItem: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 4,
  },
  date: {
    fontSize: 10,
    color: '#999',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    fontSize: 16,
  },
});
