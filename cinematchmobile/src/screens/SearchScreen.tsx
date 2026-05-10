import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Image, TouchableOpacity, Text } from 'react-native';
import { Searchbar, ActivityIndicator, Title } from 'react-native-paper';
import { COLORS, SPACING } from '../theme';
import { movieService, Movie, getImageUrl } from '../services/movieService';
import debounce from 'lodash.debounce';

const SearchScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async (query: string) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const data = await movieService.searchMovies(query);
      setResults(data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const debouncedSearch = useCallback(
    debounce((query: string) => search(query), 500),
    []
  );

  const onChangeSearch = (query: string) => {
    setSearchQuery(query);
    debouncedSearch(query);
  };

  const renderItem = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => navigation.navigate('MovieDetail', { movieId: item.id })}
    >
      <Image
        source={{ uri: getImageUrl(item.poster_path) || 'https://via.placeholder.com/90x135' }}
        style={styles.poster}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.year}>{item.release_date ? item.release_date.split('-')[0] : 'N/A'}</Text>
        <Text style={styles.rating}>⭐ {item.vote_average.toFixed(1)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Search</Title>
        <Searchbar
          placeholder="Movies, actors, genres..."
          onChangeText={onChangeSearch}
          value={searchQuery}
          style={styles.searchBar}
          placeholderTextColor="#A0A0A0"
          iconColor={COLORS.primary}
          inputStyle={{ color: COLORS.text }}
        />
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} color={COLORS.primary} />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            searchQuery.trim() ? (
              <Text style={styles.emptyText}>No results found for "{searchQuery}"</Text>
            ) : (
              <Text style={styles.emptyText}>Find your next favorite movie</Text>
            )
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingTop: 50,
    paddingBottom: SPACING.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: SPACING.md,
  },
  searchBar: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    elevation: 0,
  },
  loader: {
    marginTop: 50,
  },
  listContent: {
    padding: SPACING.md,
  },
  resultItem: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
  poster: {
    width: 90,
    height: 135,
  },
  info: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
  },
  title: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  year: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginBottom: 4,
  },
  rating: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
  },
});

export default SearchScreen;
