import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from 'react-native';
import React from 'react';

interface SearchGridCardProps {
    image: ImageSourcePropType;
    title: string;
    subtitle: string;
    onPress?: () => void;
}

export default function SearchGridCard({ image, title, subtitle, onPress }: SearchGridCardProps) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
            <Image source={image} style={styles.image} resizeMode="cover" />
            <View style={styles.textContainer}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '48%', // Approx half with some spacing
        marginBottom: 16,
    },
    image: {
        width: 169.22,
        height: 145.88, // Taller than TrendingCard (140->175 was user edit, design looks slightly different but let's start here)
        borderRadius: 16,
        marginBottom: 8,
    },
    textContainer: {
        paddingHorizontal: 4,
    },
    title: {
        fontSize: 15.54,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 13.62,
        color: '#888888',
    },
});
