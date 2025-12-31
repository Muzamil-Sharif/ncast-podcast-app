import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import FeaturedCard from '../../components/FeaturedCard';
import TrendingCard from '../../components/TrendingCard';
import UpdateItem from '../../components/UpdateItem';
import SeeAllButton from '../../components/Buttons/see all';

export default function HomeScreen() {
    const featuredData = [
        {
            id: '1',
            title: 'Simply Us',
            subtitle: 'With The Sister\'s',
            image: require('../../assets/images/large rectangle images/fav podcast left image.png'),
            tag: 'Lifestyle',
        },
        {
            id: '2',
            title: 'Rise Up',
            subtitle: 'With Olivia',
            image: require('../../assets/images/large rectangle images/fav podcast left image.jpg'),
            tag: 'Motivation',
        },
    ];

    const trendingData = [
        {
            id: '1',
            image: require('../../assets/images/large square images/top trending left image.png'),
        },
        {
            id: '2',
            image: require('../../assets/images/large square images/top trending right image.png'),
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
        {
            id: '2',
            title: '14: Isabel Mercado | Beyond Limits: Women\'s Ambitions',
            author: 'Isabel Mercado',
            duration: '27 Mins',
            image: require('../../assets/images/small square images/news update second image.png'),
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hallo Lisa!</Text>
                        <Text style={styles.subGreeting}>Find your favorite podcast</Text>
                    </View>
                    <TouchableOpacity style={styles.bellButton}>
                        <Ionicons name="notifications-outline" size={24} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Featured Section */}
                <View style={styles.section}>
                    <FlatList
                        data={featuredData}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <FeaturedCard
                                title={item.title}
                                subtitle={item.subtitle}
                                image={item.image}
                                tag={item.tag}
                            />
                        )}
                    />
                </View>

                {/* Trending Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Top Trending #10</Text>
                        <SeeAllButton onPress={() => { }} />
                    </View>
                    <FlatList
                        data={trendingData}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TrendingCard image={item.image} />
                        )}
                    />
                </View>

                {/* New Updates Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>New Updates</Text>
                        <SeeAllButton onPress={() => { }} />
                    </View>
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 20,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000000',
    },
    subGreeting: {
        fontSize: 14,
        color: '#888888',
        marginTop: 4,
    },
    bellButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    section: {
        marginBottom: 24,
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
    seeAll: {
        fontSize: 14,
        color: '#A020F0', // Purple
    },
    horizontalList: {
        paddingHorizontal: 20,
    },
    verticalList: {
        paddingHorizontal: 20,
    },
});
