import { Tabs } from 'expo-router';
import { Image } from 'react-native';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#8A2BE2',
                tabBarInactiveTintColor: '#8E8E93',
                headerShown: false,
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => (
                        <Image
                            source={require('../../assets/icons/home.png')}
                            style={{ width: 24, height: 24, tintColor: color }}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    tabBarIcon: ({ color }) => (
                        <Image
                            source={require('../../assets/icons/search.png')}
                            style={{ width: 24, height: 24, tintColor: color }}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="library"
                options={{
                    title: 'Library',
                    tabBarIcon: ({ color }) => (
                        <Image
                            source={require('../../assets/icons/library.png')}
                            style={{ width: 24, height: 24, tintColor: color }}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => (
                        <Image
                            source={require('../../assets/icons/profile.png')}
                            style={{ width: 24, height: 24, tintColor: color }}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
