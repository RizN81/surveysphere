import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SurveyCategory } from '../common/interfaces/Categories';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { SurveysPatterStyle } from '../styles/PatternsStyles';
import { SurveyUtils } from './utils/Survey.utils';

export const SurveyScreen = () => {
  const [categories, setCategories] = useState<SurveyCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);

    const categories = await SurveyUtils.fetchSurveyCategories();
    if (categories) {
      setCategories(categories);
    }
    setRefreshing(false);
  };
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

  const renderCategory = ({
    item,
    index,
  }: {
    item: SurveyCategory;
    index: number;
  }) => (
    <Pressable
      android_ripple={{ color: '#ccc', borderless: true }}
      style={({ pressed }) => [
        styles.card,
        pressed && { opacity: 0.9 }, // for iOS (since ripple is Android-only)
      ]}
      onPress={() => console.log('Pressed:', item)}
    >
      {/* <View style={styles.card}> */}
      {/* Random image for each card */}
      <View style={styles.topRow}>
        <Image
          source={{
            uri: `https://picsum.photos/seed/${item.id || index}/200/300`,
          }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.details}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subText}>{item.description}</Text>
        </View>
      </View>
      <View style={styles.separator} />
      <View style={styles.middleRow}>
        <Text style={styles.status}>
          Status: {item.isActive ? 'Active' : 'Inactive'}
        </Text>
        <Text style={styles.date}>
          Created: {item.createdAt?.toDate().toLocaleDateString()}
        </Text>
      </View>
      {/* </View> */}
    </Pressable>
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
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }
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
    // backgroundColor: SurveysPatterStyle.backgroundColor,
  },
  cardImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'capitalize',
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
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    //Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 6,

    // Shadow for Android
    elevation: 3,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },

  subText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 15,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 8,
  },
  middleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
  },
  statusContainer: {
    backgroundColor: '#ffe5cc',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ff6600',
  },
});
