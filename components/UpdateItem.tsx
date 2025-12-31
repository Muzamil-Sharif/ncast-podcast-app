import { View, Text, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import React from 'react';
import PlayButton from './Buttons/play';
import DownloadButton from './Buttons/download';
import ShareButton from './Buttons/share';
import MoreButton from './Buttons/more';

interface UpdateItemProps {
    image: ImageSourcePropType;
    title: string;
    author: string;
    duration: string;
    onPlay?: () => void;
}

export default function UpdateItem({ image, title, author, duration, onPlay }: UpdateItemProps) {
    return (
        <View style={styles.container}>
            {/* Left: Image */}
            <Image source={image} style={styles.image} resizeMode="cover" />

            {/* Right: Content */}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={2}>{title}</Text>
                <Text style={styles.meta}>
                    {author} <Text style={styles.separator}>|</Text> {duration}
                </Text>

                {/* Actions Row */}
                <View style={styles.actions}>
                    {/* Left Group: Play, Download, Share */}
                    <View style={styles.leftGroup}>
                        <PlayButton
                            variant="primary"
                            label="Play"
                            onPress={onPlay}
                            style={{ width: 66, height: 28, borderRadius: 13, paddingVertical: 0, paddingHorizontal: 0, justifyContent: 'center' }}
                            iconStyle={{ width: 20, height: 20 }}
                        />
                        <View style={{ width: 12 }} />
                        <DownloadButton onPress={() => { }} />
                        <View style={{ width: 12 }} />
                        <ShareButton onPress={() => { }} />
                        {/* <View style={{ width: 12 }} />
                        <MoreButton onPress={() => { }} /> */}
                    </View>
                    <View style={{ width: 12 }} />
                    <MoreButton onPress={() => { }} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        // width: 364, // REMOVED: Fixed width was causing overflow on smaller screens
        flex: 1, // Allow filling available space
        height: 95,
        flexDirection: 'row',
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
        // borderBottomWidth: 1, 
        // borderBottomColor: '#F5F5F5',
    },
    image: {
        width: 120,
        height: 120,
        marginLeft: -10,
        borderRadius: 16,
    },
    content: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    title: {
        fontSize: 14,
        fontWeight: 'normal',
        color: '#000000',
        lineHeight: 22,
    },
    meta: {
        fontSize: 12,
        color: '#888888',
        marginTop: 4,
        marginBottom: 8,
    },
    separator: {
        color: '#DDDDDD',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    leftGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    // iconGroup removed as it is replaced by leftGroup logic
});
