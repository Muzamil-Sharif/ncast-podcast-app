import { TouchableOpacity, Text, Image, StyleSheet, StyleProp, ViewStyle, ImageStyle } from 'react-native';
import React from 'react';

interface PlayButtonProps {
    onPress?: () => void;
    variant?: 'primary' | 'secondary';
    label?: string;
    style?: StyleProp<ViewStyle>;
    iconStyle?: StyleProp<ImageStyle>;
}

export default function PlayButton({ onPress, variant = 'primary', label = 'Play', style, iconStyle }: PlayButtonProps) {
    const isPrimary = variant === 'primary';

    return (
        <TouchableOpacity
            style={[styles.container, isPrimary ? styles.primary : styles.secondary, style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            {/* Helper logic: Primary usually white text, Secondary usually black text 
            Based on previous designs:
            - Featured Card (See "Play Now"): White translucent bg, black text, black icon.
            - Update Item (See "Play"): Purple bg, white text, white icon.
        */}
            {isPrimary ? (
                <>
                    <Image
                        source={require('../../assets/icons/Play icon/white play icon.png')}
                        style={[styles.icon, iconStyle]}
                        resizeMode="contain"
                    />
                    <Text style={styles.primaryText}>{label}</Text>
                </>
            ) : (
                <>
                    <Text style={styles.secondaryText}>{label}</Text>
                    <Image
                        source={require('../../assets/icons/Play icon/black play icon.png')}
                        style={[styles.icon, iconStyle]}
                        resizeMode="contain"
                    />
                </>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    primary: {
        backgroundColor: '#A637FF', // Purple
    },
    secondary: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)', // White translucent
    },
    icon: {
        width: 22,
        height: 22,
    },
    primaryText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 2,

    },
    secondaryText: {
        color: '#000000',
        fontWeight: 'normal',
        fontSize: 12,
        marginRight: 6,
    },
});
