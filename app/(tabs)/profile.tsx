import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import LibraryItem from '../../components/LibraryItem';
import Button from '../../components/Buttons/login button';

export default function ProfileScreen() {
    const router = useRouter();

    const recentlyPlayed = [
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
            image: require('../../assets/images/Library page/Sandy KIm.png'),
            isDownloaded: false,
        },
    ];

    const handleLogout = () => {
        router.replace('/');
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header / Edit Link */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.push('/edit-profile')}>
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Profile Card Section */}
                <View style={styles.profileSection}>
                    {/* Purple Card */}
                    <View style={styles.card}>
                        {/* Background Pattern */}
                        <Image
                            source={require('../../assets/images/Profile Images/Mask group.png')}
                            style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: 24 }}
                            resizeMode="cover"
                        />

                        {/* Avatar Container (Overlapping) */}
                        <View style={styles.avatarContainer}>
                            <Image
                                source={require('../../assets/images/Profile Images/profile.png')}
                                style={styles.avatar}
                                resizeMode="cover"
                            />
                        </View>

                        <View style={styles.cardContent}>
                            <Text style={styles.name}>Naveed Rana</Text>

                            <View style={styles.statsContainer}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statValue}>22</Text>
                                    <Text style={styles.statLabel}>Liked Podcasts</Text>
                                </View>
                                <View style={styles.divider} />
                                <View style={styles.statItem}>
                                    <Text style={styles.statValue}>158</Text>
                                    <Text style={styles.statLabel}>Following</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>


                {/* Recently Played */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Recently Played</Text>
                    {recentlyPlayed.map((item, index) => (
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

                {/* Logout Button */}
                <View style={styles.footer}>
                    <Button title="Log Out" variant="filled" onPress={handleLogout} />  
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
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    editProfileText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000000',
    },
    profileSection: {
        alignItems: 'center',
        marginBottom: 24,
        paddingHorizontal: 20,
        marginTop: 40, // Space for avatar overlap
    },
    card: {
        backgroundColor: '#573AFF',
        width: 286,
        height: 224,
        borderRadius: 24,
        paddingTop: 60, // Space for avatar half-height
        paddingBottom: 24,
        alignItems: 'center',
        position: 'relative',
    },
    avatarContainer: {
        position: 'absolute',
        top: -50, // Pull up by half height (approx 100/2)
        alignSelf: 'center',
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#FFFFFF',
        zIndex: 1,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
    cardContent: {
        alignItems: 'center',
        width: '100%',
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around', // or space-between
        width: '100%',
        paddingHorizontal: 20,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: '#D0D0D0', // Light gray text
    },
    divider: {
        width: 1,
        height: '100%',
        backgroundColor: '#555555', // Darker gray for separator
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 16,
    },
    footer: {
        paddingHorizontal: 20,
    },

});
