import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import LibraryItem from '../../components/LibraryItem';

export default function LibraryScreen() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'Queue' | 'Downloads'>('Queue');

    const libraryData = [
        {
            id: '1',
            title: '13: Bastian Antony | The Job Search Secrets',
            author: 'BAA',
            duration: '23 Mins',
            image: require('../../assets/images/Library page/Bastian Antony.png'),
            isDownloaded: true,
        },
        {
            id: '2',
            title: '58: Live Talk with Sandy Kim | Career Hacks',
            author: 'Sandy Kim',
            duration: '35 Mins',
            // Note: Actual filename has 'KIm' with capital I
            image: require('../../assets/images/Library page/Sandy KIm.png'),
            isDownloaded: false,
        },
        {
            id: '3',
            title: '125: The Sister\'s | Goal Getters: Women\'s Stories',
            author: 'The Sister\'s',
            duration: '17 Mins',
            image: require('../../assets/images/Library page/The Sister\'s.png'),
            isDownloaded: false,
        },
        {
            id: '4',
            title: '27: Turinne Vayn | Live Your Purpose!',
            author: 'Turinne Vayn',
            duration: '18 Mins',
            image: require('../../assets/images/Library page/Turinne Vayn.png'),
            isDownloaded: true,
        },
        {
            id: '5',
            title: '732: Rimberio Podcast | Man Cave Chronicles',
            author: 'Rufus Steward',
            duration: '21 Mins',
            image: require('../../assets/images/Library page/Rimberio.png'),
            isDownloaded: false,
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerTitleContainer}>
                        <Ionicons name="mic" size={24} color="#A020F0" style={styles.headerIcon} />
                        <Text style={styles.headerTitle}>My Library</Text>
                    </View>
                    <TouchableOpacity>
                        <Image
                            source={require('../../assets/images/Library page/Refresh Icon.png')}
                            style={{ width: 34, height: 34 }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'Queue' && styles.activeTab, { marginLeft: 24 }]}
                        onPress={() => setActiveTab('Queue')}
                    >
                        <Text style={[styles.tabText, activeTab === 'Queue' && styles.activeTabText]}>Queue</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'Downloads' && styles.activeTab, { marginRight: 6 }]}
                        onPress={() => router.push('/downloads')}
                    >
                        <Text style={[styles.tabText, activeTab === 'Downloads' && styles.activeTabText]}>Downloads</Text>
                    </TouchableOpacity>
                </View>

                {/* List */}
                <View style={styles.listContainer}>
                    {libraryData.map((item, index) => (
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
        paddingTop: 20,
        marginBottom: 20,
    },
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerIcon: {
        marginRight: 8,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000000',
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        justifyContent: 'space-between',
    },
    tab: {
        // marginRight: 32, // Removed fixed margin
        paddingBottom: 10,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: '#A020F0', // Purple
    },
    tabText: {
        fontSize: 16,
        color: '#888888',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#A020F0',
        fontWeight: 'bold',
    },
    listContainer: {
        // paddingHorizontal: 20, // Handled by item container padding? Check LibraryItem. 
        // LibraryItem has paddingHorizontal: 20, but that applies padding INSIDE the item container logic? 
        // LibraryItem style: container { paddingHorizontal: 20 }. 
        // So no padding needed here.
    },
});