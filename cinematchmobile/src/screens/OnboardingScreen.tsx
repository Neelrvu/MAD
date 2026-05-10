import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { Button, Chip, Title, Paragraph } from 'react-native-paper';
import { theme, COLORS, SPACING } from '../theme';
import { useAppStore } from '../store/useAppStore';
import { GENRE_MAP } from '../services/movieService';

const OnboardingScreen = () => {
  const { completeOnboarding, setUserPreferences } = useAppStore();
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);

  const toggleGenre = (genreId: number) => {
    setSelectedGenres((prev) =>
      prev.includes(genreId)
        ? prev.filter((id) => id !== genreId)
        : [...prev, genreId]
    );
  };

  const handleFinish = () => {
    setUserPreferences({ genres: selectedGenres });
    completeOnboarding();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Title style={styles.title}>Welcome to CineMatch</Title>
        <Paragraph style={styles.subtitle}>
          Help us personalize your movie recommendations by choosing your favorite genres.
        </Paragraph>

        <View style={styles.genreContainer}>
          {Object.entries(GENRE_MAP).map(([id, name]) => {
            const genreId = parseInt(id);
            const isSelected = selectedGenres.includes(genreId);
            return (
              <Chip
                key={id}
                selected={isSelected}
                onPress={() => toggleGenre(genreId)}
                style={[styles.chip, isSelected && styles.selectedChip]}
                textStyle={[styles.chipText, isSelected && styles.selectedChipText]}
                showSelectedOverlay
              >
                {name}
              </Chip>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          mode="contained"
          onPress={handleFinish}
          disabled={selectedGenres.length === 0}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          {selectedGenres.length === 0 ? 'Select at least one genre' : 'Get Started'}
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginBottom: SPACING.xl,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    backgroundColor: COLORS.surface,
    marginBottom: SPACING.sm,
  },
  selectedChip: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.text,
  },
  selectedChipText: {
    color: '#000',
    fontWeight: 'bold',
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.surface,
  },
  button: {
    borderRadius: 8,
  },
  buttonContent: {
    height: 50,
  },
});

export default OnboardingScreen;
