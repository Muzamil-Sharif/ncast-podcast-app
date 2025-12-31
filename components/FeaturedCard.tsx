import { View, Text, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import React from 'react';
import PlayButton from './Buttons/play';

interface FeaturedCardProps {
    image: ImageSourcePropType;
    title: string;
    subtitle: string;
    tag?: string;
}

export default function FeaturedCard({ image, title, subtitle, tag }: FeaturedCardProps) {
    return (
        <View style={styles.container}>
            <Image source={image} style={styles.image} resizeMode="cover" />
            <View style={styles.overlay}>
                {tag && <Text style={styles.tag}>{tag}</Text>}
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>

                <PlayButton
                    variant="secondary"
                    label="Play Now"
                    onPress={() => { }}
                    style={{
                        width: 115,
                        height: 40,
                        borderRadius: 20,
                        paddingVertical: 0,
                        paddingHorizontal: 16,
                        position: 'absolute',
                        bottom: 16,
                        right: 16,
                    }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 270,
        height: 148,
        borderRadius: 24,
        overflow: 'hidden',
        marginRight: 28,
        marginLeft: -7,
        position: 'relative',
        backgroundColor: '#000', // fallback
    },
    image: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
        justifyContent: 'flex-end',
    },
    tag: {
        color: '#FFFFFF',
        fontSize: 12,
        fontFamily: 'Inter',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 22, // Large title "Simply Us"
        fontWeight: 'bold',
        marginBottom: 6,
        fontFamily: 'Inter',
    },
    subtitle: {
        color: '#FFFFFF',
        fontSize: 15,
        marginBottom: 3,
        fontWeight: 'bold',
        fontFamily: 'Inter',
    },
});
