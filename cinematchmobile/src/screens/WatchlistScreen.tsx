import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Image, TouchableOpacity, Text } from 'react-native';
import { Title, ActivityIndicator, IconButton } from 'react-native-paper';
import { COLORS, SPACING } from '../theme';
import { movieService, Movie, getImageUrl } from '../services/movieService';
import { useAppStore } from '../store/useAppStore';

const WatchlistScreen = ({ navigation }: any) => {
  const { watchlist } = useAppStore();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchWatchlistDetails = async () => {
      if (watchlist.length === 0) {
        setMovies([]);
        return;
      }
      setLoading(true);
      try {
        const data = await Promise.all(
          watchlist.map(async (id) => {
            const details = await movieService.getMovieDetails(id);
            return details;
          })
        );
        setMovies(data);
      } catch (error) {
        console.error('Error fetching watchlist:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchWatchlistDetails();
  }, [watchlist]);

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
      <IconButton icon="chevron-right" iconColor={COLORS.textMuted} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Watchlist</Title>
        <Text style={styles.countText}>{watchlist.length} Movies Saved</Text>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} color={COLORS.primary} />
      ) : watchlist.length === 0 ? (
        <View style={styles.emptyContainer}>
          <IconButton icon="bookmark-multiple-outline" size={80} iconColor={COLORS.surface} />
          <Text style={styles.emptyText}>Your watchlist is empty</Text>
          <TouchableOpacity onPress={() => navigation.navigate('HomeTab')}>
            <Text style={styles.browseText}>Browse movies</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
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
  },
  countText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  loader: {
    marginTop: 100,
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
    alignItems: 'center',
  },
  poster: {
    width: 70,
    height: 105,
  },
  info: {
    flex: 1,
    padding: SPACING.md,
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 18,
    marginBottom: 8,
  },
  browseText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WatchlistScreen;
