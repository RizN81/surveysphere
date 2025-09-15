import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { SurveyCategory } from '../common/interfaces/Categories';
import CustomHeader from '../components/Header/CustomHeader';
import PatternBackground from '../styles/PatternBackground';
import { SurveysPatterStyle } from '../styles/PatternsStyles';
import { SurveyUtils } from './utils/Survey.utils';

export const SurveyScreen = () => {
  const [categories, setCategories] = useState<SurveyCategory[]>([]);
  const [searchResults, setSearchResults] = useState<SurveyCategory[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    activeOnly: false,
    sortDirection: 'desc', // 'asc' | 'desc'
    startDate: null as Date | null,
    endDate: null as Date | null,
  });
  const theme = useTheme();
  const onRefresh = async () => {
    setRefreshing(true);
    const categories = await SurveyUtils.fetchSurveyCategories();
    if (categories) {
      setCategories(categories);
    }
    setRefreshing(false);
  };
  const getCategories = async () => {
    setLoading(true);
    const categories = await SurveyUtils.fetchSurveyCategories();

    if (categories) {
      setCategories(categories);
    }
    setLoading(false);
  };

  useEffect(() => {
    getCategories();
  }, []);
  // whenever filters or search changes, re-apply in-memory filtering
  useEffect(() => {
    let filtered = [...categories];

    if (filters.activeOnly) {
      filtered = filtered.filter(c => c.isActive === true);
    }

    if (filters.startDate) {
      filtered = filtered.filter(
        c => c.createdAt.toDate() >= filters.startDate!,
      );
    }
    if (filters.endDate) {
      filtered = filtered.filter(c => c.createdAt.toDate() <= filters.endDate!);
    }

    filtered.sort((a, b) => {
      const aTime = a.createdAt?.toDate().getTime() || 0;
      const bTime = b.createdAt?.toDate().getTime() || 0;
      return filters.sortDirection === 'asc' ? aTime - bTime : bTime - aTime;
    });

    if (searchText) {
      const q = searchText.toLowerCase();
      filtered = filtered.filter(
        c =>
          c.title?.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q),
      );
    }

    setSearchResults(filtered);
  }, [categories, filters, searchText]);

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
        {
          backgroundColor: item.isActive ? theme.colors.surface : '#A6A6A6', // card background
          borderRadius: 12,
          margin: 8,
          padding: 12,
          shadowColor: theme.colors.onSurface,
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 4,
          elevation: 3, // for Android shadow
        },
        pressed && { opacity: 0.9 }, // iOS pressed effect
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
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            {item.title}
          </Text>
          <Text
            style={[
              styles.subText,
              {
                color: theme.colors.onSurfaceVariant || theme.colors.onSurface,
              },
            ]}
          >
            {item.description}
          </Text>
        </View>
      </View>
      <View
        style={[
          styles.separator,
          {
            backgroundColor:
              theme.colors.outlineVariant || theme.colors.outline,
          },
        ]}
      />
      <View style={styles.middleRow}>
        <Text
          style={[
            styles.status,
            {
              color: item.isActive ? '#50C878' : theme.colors.error,
            },
          ]}
        >
          Status: {item.isActive ? 'Active' : 'Inactive'}
        </Text>
        <Text
          style={[
            styles.date,
            { color: theme.colors.onSurfaceVariant || theme.colors.onSurface },
          ]}
        >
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
        showFilter={true}
        showSearch={true}
        onFilterPress={() => {
          setShowSearch(false);
          setShowFilter(prev => !prev);
        }}
        onProfilePress={() => {
          console.log('On Profile Pressed');
        }}
        onSearchPress={() => {
          setShowFilter(false);
          setShowSearch(prev => !prev);
        }}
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
        {showSearch && (
          <View style={styles.searchContainer}>
            <Icon
              name="card-search-outline"
              size={30}
              color="#444"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search categories... (only active)"
              placeholderTextColor="#888"
              value={searchText}
              onChangeText={async val => {
                setSearchText(val);
                // if (val.length > 1) {
                //   // Call your search utility
                //   const results = await SurveyUtils.searchSurveyCategory(val);
                //   setCategories(results ?? []);
                // } else {
                //   getCategories();
                // }
              }}
              autoFocus
            />
            {searchText && (
              <Icon
                name="close"
                size={30}
                color="#444"
                style={styles.searchIcon}
                onPress={() => {
                  setSearchText('');
                  getCategories();
                }}
              />
            )}
          </View>
        )}
        {showFilter && (
          <View style={styles.filterContainer}>
            {/* Active Only Toggle */}
            <TouchableOpacity
              style={styles.filterOption}
              onPress={() =>
                setFilters(prev => ({ ...prev, activeOnly: !prev.activeOnly }))
              }
            >
              <MaterialIcons
                name={
                  filters.activeOnly ? 'check-box' : 'check-box-outline-blank'
                }
                size={20}
                color="#444"
                style={styles.filterIcon}
              />
              <Text style={styles.filterText}>Show Active Only</Text>
            </TouchableOpacity>

            {/* Sort ASC / DESC */}
            <TouchableOpacity
              style={styles.filterOption}
              onPress={() =>
                setFilters(prev => ({
                  ...prev,
                  sortDirection: prev.sortDirection === 'asc' ? 'desc' : 'asc',
                }))
              }
            >
              <MaterialIcons
                name={
                  filters.sortDirection === 'asc'
                    ? 'arrow-upward'
                    : 'arrow-downward'
                }
                size={20}
                color="#444"
                style={styles.filterIcon}
              />
              <Text style={styles.filterText}>
                Sort: {filters.sortDirection.toUpperCase()}
              </Text>
            </TouchableOpacity>

            {/* Date Range (simplified input) */}
            <Text style={{ fontWeight: '600', marginTop: 10 }}>Date Range</Text>
            <TouchableOpacity
              style={styles.filterOption}
              onPress={() => {
                /* open a DatePicker modal */
              }}
            >
              <MaterialIcons
                name="date-range"
                size={20}
                color="#444"
                style={styles.filterIcon}
              />
              <Text style={styles.filterText}>
                From:{' '}
                {filters.startDate ? filters.startDate.toDateString() : 'Any'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.filterOption}
              onPress={() => {
                /* open a DatePicker modal */
              }}
            >
              <MaterialIcons
                name="date-range"
                size={20}
                color="#444"
                style={styles.filterIcon}
              />
              <Text style={styles.filterText}>
                To: {filters.endDate ? filters.endDate.toDateString() : 'Any'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        {loading ? (
          <Text>Loading...</Text>
        ) : (
          <View style={styles.screen}>
            <View style={styles.container}>
              <FlatList
                data={searchResults ?? categories}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginHorizontal: 16,
    marginTop: 8,
    paddingHorizontal: 10,
    minHeight: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  filterContainer: {
    backgroundColor: '#fff',
    margin: 12,
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  filterIcon: {
    marginRight: 8,
  },
  filterText: {
    fontSize: 16,
    color: '#333',
  },
});
