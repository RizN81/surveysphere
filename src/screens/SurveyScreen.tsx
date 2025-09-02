import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SurveyCategory } from '../common/interfaces/Categories';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { SurveysPatterStyle } from '../styles/PatternsStyles';
import { SurveyUtils } from './utils/Survey.utils';

export const SurveyScreen = () => {
  const [categories, setCategories] = useState<SurveyCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCategories = async () => {
      setLoading(true);
      const categories = await SurveyUtils.fetchSurveyCategories();
      if (categories) {
        setCategories(categories);
      }
      setLoading(false);
    };
    getCategories();
  }, []);

  const renderCategory = ({ item }: { item: SurveyCategory }) => (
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

  return (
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
        {loading ? (
          <Text>Loading...</Text>
        ) : (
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
        )}
      </PatternBackground>
    </>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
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
});
