import { View, Text, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import PlayButton from './Buttons/play';
import MoreButton from './Buttons/more';

interface LibraryItemProps {
    index: number;
    image: ImageSourcePropType;
    title: string;
    author: string;
    duration: string;
    onPlay?: () => void;
    isDownloaded?: boolean;
}

export default function LibraryItem({ index, image, title, author, duration, onPlay, isDownloaded = false }: LibraryItemProps) {
    return (
        <View style={styles.container}>
            {/* Index Number */}
            <Text style={styles.index}>{index}.</Text>

            {/* Content Card (Similar to UpdateItem) */}
            <View style={styles.card}>
                <Image source={image} style={styles.image} resizeMode="cover" />

                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={2}>{title}</Text>
                    <Text style={styles.meta}>
                        {author} <Text style={styles.separator}>|</Text> {duration}
                    </Text>

                    {/* Actions Row */}
                    <View style={styles.actions}>
                        {/* Play Button */}
                        <PlayButton
                            variant="primary"
                            label="Play"
                            onPress={onPlay}
                            style={{ width: 66, height: 28, borderRadius: 13, paddingVertical: 0, paddingHorizontal: 0, justifyContent: 'center' }}
                            iconStyle={{ width: 20, height: 20 }}
                        />

                        {/* Check Circle (Green) */}
                        <Ionicons name="checkmark-circle" size={24} color="#5BE04A" style={styles.actionIcon} />

                        {/* Download Circle */}
                        <Ionicons
                            name={isDownloaded ? "arrow-down-circle" : "arrow-down-circle-outline"}
                            size={24}
                            color={isDownloaded ? "#5BE04A" : "#000000"}
                            style={styles.actionIcon}
                        />

                        {/* More Button - Absolutely positioned */}
                        <View style={{ position: 'absolute', right: 0 }}>
                            <MoreButton
                                onPress={() => { }}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingHorizontal: 20,
    },
    index: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000000',
        marginRight: 12,
        width: 20, // Fixed width for alignment
    },
    card: {
        flex: 1,
        flexDirection: 'row',
    },
    image: {
        width: 115, // Slightly smaller than UpdateItem? Design looks like it. UpdateItem was 120. This looks smaller relative to height. Let's try 90.
        height: 115,
        borderRadius: 10,
    },
    content: {
        flex: 1,
        marginLeft: 10,
        justifyContent: 'space-between',
        paddingVertical: 6,
        marginBottom: 6,
    },
    title: {
        fontSize: 14,
        fontWeight: 'normal',
        color: '#000000',
        lineHeight: 20,
    },
    meta: {
        fontSize: 12,
        color: '#888888',
        marginTop: 2,
        marginBottom: 8,
    },
    separator: {
        color: '#DDDDDD',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        // gap: 12, // Using explicit margins might be safer if gap not fully supported on all RN versions, but gap is fine in Expo. 
        // Keeping gap for the relative items (Play, Check, Down). 
        // But need to ensure they don't overlap More button if text is long? 
        // With flex layout, the meta/title takes width. The actions row takes width. 
        // I need to ensure the actions row has width '100%'?
        width: '100%',
        height: 28,
        position: 'relative',
    },
    actionIcon: {
        marginLeft: 12, // Re-adding margin since I'm removing gap to be exact with UpdateItem style logic?
        // In UpdateItem we used spacer Views. Here I will use marginLeft.
    },
});
