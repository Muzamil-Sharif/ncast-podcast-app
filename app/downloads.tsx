import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import LibraryItem from '../components/LibraryItem';

export default function DownloadsScreen() {
    const router = useRouter();

    const downloadsData = [
        {
            id: '1',
            title: '13: Bastian Antony | The Job Search Secrets',
            author: 'BAA',
            duration: '23 Mins',
            image: require('../assets/images/Library page/Bastian Antony.png'),
            isDownloaded: true,
        },
        {
            id: '4',
            title: '27: Turinne Vayn | Live Your Purpose!',
            author: 'Turinne Vayn',
            duration: '18 Mins',
            image: require('../assets/images/Library page/Turinne Vayn.png'),
            isDownloaded: true,
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#000000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Downloads</Text>
                    <View style={{ width: 24 }} />
                </View>

                {/* List */}
                <View style={styles.listContainer}>
                    {downloadsData.map((item, index) => (
                        <LibraryItem
                            key={item.id}
                            index={index + 1}
                            title={item.title}
                            author={item.author}
                            duration={item.duration}
                            image={item.image}
                            isDownloaded={item.isDownloaded}
                        />
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        marginBottom: 20,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000000',
    },
    listContainer: {
        // Inherits default behavior
    },
});
