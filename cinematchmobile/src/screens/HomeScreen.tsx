import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList, TouchableOpacity, Image, Text, RefreshControl } from 'react-native';
import { Title, ActivityIndicator, IconButton, Button } from 'react-native-paper';
import { theme, COLORS, SPACING } from '../theme';
import { movieService, Movie, getImageUrl, GENRE_MAP } from '../services/movieService';
import { useAppStore } from '../store/useAppStore';


const MovieCard = ({ movie, onPress }: { movie: Movie; onPress: () => void }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
    <Image
      source={{ uri: getImageUrl(movie.poster_path) || 'https://via.placeholder.com/150x225' }}
      style={styles.cardImage}
      resizeMode="cover"
    />
    <View style={styles.cardRating}>
      <IconButton icon="star" iconColor={COLORS.primary} size={12} style={styles.ratingIcon} />
      <Text style={styles.ratingText}>{movie.vote_average.toFixed(1)}</Text>
    </View>
    <Text style={styles.cardTitle} numberOfLines={1}>{movie.title}</Text>
  </TouchableOpacity>
);

const MovieSection = ({ title, movies, onMoviePress }: { title: string; movies: Movie[]; onMoviePress: (movie: Movie) => void }) => (
  <View style={styles.section}>
    <Title style={styles.sectionTitle}>{title}</Title>
    <FlatList
      data={movies}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <MovieCard movie={item} onPress={() => onMoviePress(item)} />}
      contentContainerStyle={styles.listContent}
    />
  </View>
);

const HomeScreen = ({ navigation }: any) => {
  const { userPreferences, watchlist: watchlistIds } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [trending, setTrending] = useState<Movie[]>([]);
  const [genreMovies, setGenreMovies] = useState<{ name: string; movies: Movie[] }[]>([]);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);

  const fetchRecommendations = async () => {
    const recs = await movieService.getCombinedRecommendations(watchlistIds);
    setRecommendations(recs);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const trendingData = await movieService.getTrending();
      setTrending(trendingData);

      // Fetch movies for user specific genres
      const genreData = await Promise.all(
        userPreferences.genres.slice(0, 3).map(async (genreId) => {
          const movies = await movieService.getMoviesByGenre(genreId);
          return { name: GENRE_MAP[genreId], movies };
        })
      );
      setGenreMovies(genreData);
      await fetchRecommendations();
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchRecommendations();
  }, [watchlistIds]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
    >
      <View style={styles.header}>
        <Title style={styles.headerTitle}>CineMatch</Title>
        <IconButton icon="account-circle-outline" iconColor={COLORS.primary} size={28} />
      </View>

      {watchlistIds.length > 0 && (
        <Button mode="contained" onPress={fetchRecommendations} style={styles.actionButton}>
          Get Recommendations
        </Button>
      )}

      {recommendations.length > 0 && (
        <MovieSection
          title="Recommended For You"
          movies={recommendations}
          onMoviePress={(movie) => navigation.navigate('MovieDetail', { movieId: movie.id })}
        />
      )}

      <MovieSection
        title="Trending Now"
        movies={trending}
        onMoviePress={(movie) => navigation.navigate('MovieDetail', { movieId: movie.id })}
      />

      {genreMovies.map((section) => (
        <MovieSection
          key={section.name}
          title={section.name}
          movies={section.movies}
          onMoviePress={(movie) => navigation.navigate('MovieDetail', { movieId: movie.id })}
        />
      ))}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
    margin: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: 50,
    marginBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    paddingHorizontal: SPACING.md,
    fontSize: 20,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  listContent: {
    paddingHorizontal: SPACING.sm,
  },
  card: {
    width: 140,
    marginHorizontal: SPACING.xs,
  },
  cardImage: {
    width: 140,
    height: 210,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  cardTitle: {
    marginTop: SPACING.xs,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  cardRating: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 6,
  },
  ratingIcon: {
    margin: 0,
    padding: 0,
  },
  ratingText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
