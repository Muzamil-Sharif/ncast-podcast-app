import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import React from 'react';

interface DownloadButtonProps {
    onPress?: () => void;
}

export default function DownloadButton({ onPress }: DownloadButtonProps) {
    return (
        <TouchableOpacity style={styles.iconButton} onPress={onPress}>
            <Image
                source={require('../../assets/icons/download icon.png')}
                style={styles.actionIcon}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    iconButton: {
        padding: 4,
    },
    actionIcon: {
        width: 20,
        height: 20,
        tintColor: '#888888',
    },
});
