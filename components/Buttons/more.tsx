import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import React from 'react';

interface MoreButtonProps {
    onPress?: () => void;
}

export default function MoreButton({ onPress }: MoreButtonProps) {
    return (
        <TouchableOpacity style={styles.iconButton} onPress={onPress}>
            <Image
                source={require('../../assets/icons/more icon.png')}
                style={styles.moreIcon}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    iconButton: {
        padding: 4,
        color: '#AAAAAA',
    },
    moreIcon: {
        width: 16,
        height: 16,
        tintColor: '#888888',
    },
});
