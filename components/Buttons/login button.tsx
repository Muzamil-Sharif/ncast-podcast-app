import { TouchableOpacity, Text, StyleSheet, Image, ImageSourcePropType, View } from 'react-native';
import React from 'react';

interface ButtonProps {
    title: string;
    onPress: () => void;
    icon?: ImageSourcePropType;
    variant?: 'filled' | 'outline';
}

export default function Button({ title, onPress, icon, variant = 'filled' }: ButtonProps) {
    const isFilled = variant === 'filled';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isFilled ? styles.filledButton : styles.outlineButton
            ]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            {icon && <Image source={icon} style={styles.icon} resizeMode="contain" />}
            <Text style={[styles.text, isFilled ? styles.filledText : styles.outlineText]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        width: '100%',
        marginBottom: 16,
    },
    filledButton: {
        backgroundColor: '#EEEEEE', // Light gray background
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#8D5CF6',
    },
    text: {
        fontSize: 16,
        fontWeight: '500',
        marginLeft: 8,
    },
    filledText: {
        color: '#000000',
    },
    outlineText: {
        color: '#000000',
    },
    icon: {
        width: 20,
        height: 20,
    },
});
