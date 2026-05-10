import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Text, Dimensions, Linking } from 'react-native';
import { Title, Paragraph, Button, IconButton, ActivityIndicator } from 'react-native-paper';
import { COLORS, SPACING } from '../theme';
import { movieService, getImageUrl } from '../services/movieService';
import { useAppStore } from '../store/useAppStore';

const { width } = Dimensions.get('window');

const MovieDetailScreen = ({ route, navigation }: any) => {
  const { movieId } = route.params;
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await movieService.getMovieDetails(movieId);
        setMovie(data);
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [movieId]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  const isSaved = isInWatchlist(movieId);

  const handleTrailer = () => {
    const trailer = movie?.videos?.results?.find((v: any) => v.type === 'Trailer');
    if (trailer) {
      Linking.openURL(`https://www.youtube.com/watch?v=${trailer.key}`);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={{ uri: getImageUrl(movie?.backdrop_path, 'original') || getImageUrl(movie.poster_path) || '' }}
            style={styles.backdrop}
          />
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <IconButton icon="arrow-left" iconColor="#FFF" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} />
          </TouchableOpacity>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.titleRow}>
            <Title style={styles.title}>{movie.title}</Title>
            <IconButton
              icon={isSaved ? 'bookmark' : 'bookmark-outline'}
              iconColor={isSaved ? COLORS.primary : '#FFF'}
              size={28}
              onPress={() => isSaved ? removeFromWatchlist(movieId) : addToWatchlist(movieId)}
            />
          </View>

          <Text style={styles.metaText}>
            {movie.release_date.split('-')[0]}  •  {movie.runtime} min  •  ⭐ {movie.vote_average.toFixed(1)}
          </Text>

          <View style={styles.actionButtons}>
            <Button mode="contained" onPress={handleTrailer} style={styles.watchButton} icon="play">
              Watch Trailer
            </Button>
          </View>

          <Paragraph style={styles.overview}>{movie.overview}</Paragraph>

          <Title style={styles.sectionTitle}>Cast</Title>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.castList}>
            {movie.credits?.cast?.slice(0, 10).map((person: any) => (
              <View key={person.id} style={styles.castItem}>
                <Image
                  source={{ uri: getImageUrl(person.profile_path) || 'https://via.placeholder.com/80x80' }}
                  style={styles.castImage}
                />
                <Text style={styles.castName} numberOfLines={1}>{person.name}</Text>
                <Text style={styles.castRole} numberOfLines={1}>{person.character}</Text>
              </View>
            ))}
          </ScrollView>

          {movie.similar?.results?.length > 0 && (
            <>
              <Title style={styles.sectionTitle}>Similar Movies</Title>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.similarList}>
                {movie.similar.results.slice(0, 10).map((similar: any) => (
                  <TouchableOpacity
                    key={similar.id}
                    onPress={() => navigation.push('MovieDetail', { movieId: similar.id })}
                    style={styles.similarItem}
                  >
                    <Image
                      source={{ uri: getImageUrl(similar.poster_path) || '' }}
                      style={styles.similarImage}
                    />
                    <Text style={styles.similarTitle} numberOfLines={1}>{similar.title}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}
        </View>
      </ScrollView>
    </View>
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
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    height: 300,
    width: '100%',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 10,
  },
  detailsContainer: {
    marginTop: -20,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: SPACING.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
  },
  metaText: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginBottom: SPACING.md,
  },
  actionButtons: {
    flexDirection: 'row',
    marginBottom: SPACING.lg,
  },
  watchButton: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: COLORS.secondary,
  },
  overview: {
    color: '#EEE',
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  castList: {
    marginBottom: SPACING.lg,
  },
  castItem: {
    width: 80,
    marginRight: SPACING.md,
    alignItems: 'center',
  },
  castImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.surface,
    marginBottom: 4,
  },
  castName: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  castRole: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
  },
  similarList: {
    marginBottom: SPACING.md,
  },
  similarItem: {
    width: 100,
    marginRight: SPACING.md,
  },
  similarImage: {
    width: 100,
    height: 150,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
  },
  similarTitle: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 4,
  },
});

export default MovieDetailScreen;
