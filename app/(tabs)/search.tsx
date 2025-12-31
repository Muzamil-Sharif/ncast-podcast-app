import { View, Text, StyleSheet, ScrollView, TextInput, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import SearchGridCard from '../../components/SearchGridCard';
import UpdateItem from '../../components/UpdateItem';
import SeeAllButton from '../../components/Buttons/see all';

export default function SearchScreen() {
    const [searchQuery, setSearchQuery] = useState('');

    const gridData = [
        {
            id: '1',
            title: 'Mind of an Entrepreneur',
            subtitle: 'Business',
            image: require('../../assets/images/Search page/Business.png'),
        },
        {
            id: '2',
            title: 'Unravelling the Mind',
            subtitle: 'Healthy Lifestyle',
            image: require('../../assets/images/Search page/Healthy Lifestyle.png'),
        },
        {
            id: '3',
            title: 'A Tale of Writer',
            subtitle: 'Educational',
            image: require('../../assets/images/Search page/Educational.png'),
        },
        {
            id: '4',
            title: 'Addiction to Social!',
            subtitle: 'Sociology',
            image: require('../../assets/images/Search page/Sociology.png'),
        },
    ];

    const updatesData = [
        {
            id: '1',
            title: '13: Bastian Antony | The Job Search Secrets',
            author: 'BAA',
            duration: '23 Mins',
            image: require('../../assets/images/small square images/news update first image.png'),
        },
        // Adding a third one to match design feeling of a list
        {
            id: '2',
            title: '09: Bastian Antony | The Job Search Secrets',
            author: 'BAA',
            duration: '29 Mins',
            image: require('../../assets/images/small square images/news update first image.png'),
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <Image
                            source={require('../../assets/icons/Search Icon.png')}
                            style={styles.searchIcon}
                            resizeMode="contain"
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search the podcast here..."
                            placeholderTextColor="#888888"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                </View>

                {/* Grid Section */}
                <View style={styles.gridContainer}>
                    {gridData.map((item) => (
                        <SearchGridCard
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            subtitle={item.subtitle}
                        />
                    ))}
                </View>

                {/* New Updates Section */}
                <View>
                    <View style={styles.verticalList}>
                        {updatesData.map((item) => (
                            <UpdateItem
                                key={item.id}
                                title={item.title}
                                author={item.author}
                                duration={item.duration}
                                image={item.image}
                            />
                        ))}
                    </View>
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
    searchContainer: {
        paddingHorizontal: 20,
        marginVertical: 16,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F2', // Light gray background
        borderRadius: 44, // Fully rounded
        paddingHorizontal: 18,
        height: 62.24,
        width: '100%',
        marginTop: 34,
    },
    searchIcon: {
        width: 20,
        height: 20,
        tintColor: '#000000',
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#000000',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 24,
        marginTop: 12,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
    },
    verticalList: {
        paddingHorizontal: 20,
    },
});