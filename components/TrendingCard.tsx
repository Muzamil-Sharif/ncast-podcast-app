import { View, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from 'react-native';
import React from 'react';

interface TrendingCardProps {
    image: ImageSourcePropType;
    onPress?: () => void;
}

export default function TrendingCard({ image, onPress }: TrendingCardProps) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
            <Image source={image} style={styles.image} resizeMode="cover" />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 180, // Square-ish or slightly rectangular
        height: 175,
        borderRadius: 16,
        overflow: 'hidden',
        marginRight: 12,
        marginLeft: -7,
        backgroundColor: 'white',
        
    },
    image: {
        width: '100%',
        height: '100%',
    },
});
