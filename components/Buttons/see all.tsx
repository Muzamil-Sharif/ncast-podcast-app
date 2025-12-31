import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import React from 'react';

interface SeeAllButtonProps {
    onPress?: () => void;
}

export default function SeeAllButton({ onPress }: SeeAllButtonProps) {
    return (
        <TouchableOpacity onPress={onPress}>
            <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    seeAll: {
        fontSize: 14,
        color: '#A020F0', // Purple
    },
});
