import 'react-native-gesture-handler';
import { useCallback, useRef } from 'react';
import {
  Text,
  View,
  StyleSheet,
  Pressable,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  AnchorList,
  type AnchorSection,
  type AnchorListRef,
  type RenderItemInfo,
  type RenderSectionHeaderInfo,
  type RenderMenuItemInfo,
} from 'react-native-anchor-list';

// ─── Mock Data ─────────────────────────────────────────────

interface FoodItem {
  id: string;
  name: string;
  price: number;
  desc: string;
}

const SECTIONS: AnchorSection<FoodItem>[] = [
  {
    key: 'recommend',
    title: '推荐',
    data: Array.from({ length: 6 }, (_, i) => ({
      id: `rec-${i}`,
      name: `推荐菜品 ${i + 1}`,
      price: Math.round(15 + Math.random() * 30),
      desc: '店长推荐，好评率 95%+',
    })),
  },
  {
    key: 'staple',
    title: '主食',
    data: Array.from({ length: 8 }, (_, i) => ({
      id: `staple-${i}`,
      name: `主食 ${i + 1}`,
      price: Math.round(10 + Math.random() * 20),
      desc: '分量十足，管饱',
    })),
  },
  {
    key: 'drink',
    title: '饮品',
    data: Array.from({ length: 5 }, (_, i) => ({
      id: `drink-${i}`,
      name: `饮品 ${i + 1}`,
      price: Math.round(5 + Math.random() * 15),
      desc: '冰爽解渴',
    })),
  },
  {
    key: 'dessert',
    title: '甜品',
    data: Array.from({ length: 4 }, (_, i) => ({
      id: `dessert-${i}`,
      name: `甜品 ${i + 1}`,
      price: Math.round(8 + Math.random() * 18),
      desc: '餐后来一份',
    })),
  },
  {
    key: 'snack',
    title: '小食',
    data: Array.from({ length: 7 }, (_, i) => ({
      id: `snack-${i}`,
      name: `小食 ${i + 1}`,
      price: Math.round(6 + Math.random() * 12),
      desc: '加餐必备',
    })),
  },
  {
    key: 'combo',
    title: '套餐',
    data: Array.from({ length: 3 }, (_, i) => ({
      id: `combo-${i}`,
      name: `超值套餐 ${i + 1}`,
      price: Math.round(25 + Math.random() * 20),
      desc: '省心省钱',
    })),
  },
];

// ─── Demo Screens ──────────────────────────────────────────

type RootStackParamList = {
  Home: undefined;
  Basic: undefined;
  SideMenu: undefined;
  CustomRender: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

function HomeScreen({ navigation }: any) {
  const demos = [
    { key: 'Basic' as const, title: 'BasicDemo', desc: '水平顶部菜单 + 基础列表' },
    { key: 'SideMenu' as const, title: 'SideMenuDemo', desc: '垂直侧边菜单（饿了么风格）' },
    { key: 'CustomRender' as const, title: 'CustomRenderDemo', desc: '自定义菜单项 + section header 渲染' },
  ];

  return (
    <View style={styles.homeContainer}>
      <Text style={styles.appTitle}>react-native-anchor-list</Text>
      <Text style={styles.appSubtitle}>Demo App</Text>
      {demos.map((demo) => (
        <Pressable
          key={demo.key}
          style={styles.demoCard}
          onPress={() => navigation.navigate(demo.key)}
        >
          <Text style={styles.demoTitle}>{demo.title}</Text>
          <Text style={styles.demoDesc}>{demo.desc}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function BasicDemoScreen() {
  const listRef = useRef<AnchorListRef>(null);

  const renderItem = useCallback(({ item }: RenderItemInfo<FoodItem>) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDesc}>{item.desc}</Text>
        <Text style={styles.itemPrice}>¥{item.price}</Text>
      </View>
    </View>
  ), []);

  const renderSectionHeader = useCallback(
    ({ section }: RenderSectionHeaderInfo<FoodItem>) => (
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{section.title}</Text>
        <Text style={styles.sectionCount}>{section.data.length} 个</Text>
      </View>
    ),
    []
  );

  return (
    <AnchorList
      ref={listRef}
      sections={SECTIONS}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      keyExtractor={(item) => item.id}
      menuPosition="top"
      onSectionChange={(_index, section) => {
        console.log(`Section changed: ${section.title}`);
      }}
      ListHeaderComponent={
        <View style={styles.banner}>
          <Text style={styles.bannerText}>水平顶部菜单 + 滚动联动</Text>
        </View>
      }
    />
  );
}

function SideMenuDemoScreen() {
  const renderItem = useCallback(({ item }: RenderItemInfo<FoodItem>) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDesc}>{item.desc}</Text>
        <Text style={styles.itemPrice}>¥{item.price}</Text>
      </View>
    </View>
  ), []);

  return (
    <AnchorList
      sections={SECTIONS}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      menuPosition="left"
      menuStyle={{ width: 90, backgroundColor: '#f8f8f8' }}
    />
  );
}

function CustomRenderDemoScreen() {
  const renderItem = useCallback(({ item }: RenderItemInfo<FoodItem>) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDesc}>{item.desc}</Text>
        <Text style={styles.itemPrice}>¥{item.price}</Text>
      </View>
    </View>
  ), []);

  const renderMenu = useCallback(
    ({ item, isActive }: RenderMenuItemInfo<FoodItem>) => (
      <Pressable
        style={[
          styles.customMenuItem,
          isActive && styles.customMenuItemActive,
        ]}
      >
        <Text
          style={[
            styles.customMenuText,
            isActive && styles.customMenuTextActive,
          ]}
        >
          {item.title}
        </Text>
        <Text style={styles.customMenuCount}>
          {item.data.length}
        </Text>
      </Pressable>
    ),
    []
  );

  const renderSectionHeader = useCallback(
    ({ section }: RenderSectionHeaderInfo<FoodItem>) => (
      <View style={styles.customSectionHeader}>
        <View style={styles.sectionDot} />
        <Text style={styles.customSectionTitle}>{section.title}</Text>
      </View>
    ),
    []
  );

  return (
    <AnchorList
      sections={SECTIONS}
      renderItem={renderItem}
      renderMenu={renderMenu}
      renderSectionHeader={renderSectionHeader}
      keyExtractor={(item) => item.id}
      menuPosition="top"
    />
  );
}

// ─── Navigation ────────────────────────────────────────────

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: '#007AFF',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'AnchorList Demos' }}
        />
        <Stack.Screen
          name="Basic"
          component={BasicDemoScreen}
          options={{ title: 'BasicDemo - 水平菜单' }}
        />
        <Stack.Screen
          name="SideMenu"
          component={SideMenuDemoScreen}
          options={{ title: 'SideMenuDemo - 侧边菜单' }}
        />
        <Stack.Screen
          name="CustomRender"
          component={CustomRenderDemoScreen}
          options={{ title: 'CustomRenderDemo - 自定义渲染' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ─── Styles ────────────────────────────────────────────────

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 16,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  appSubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 24,
  },
  demoCard: {
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  demoDesc: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  banner: {
    padding: 20,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  bannerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  sectionCount: {
    fontSize: 12,
    color: '#999',
  },
  itemCard: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  itemDesc: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B35',
    marginTop: 6,
  },
  // Custom render demo styles
  customMenuItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  customMenuItemActive: {
    backgroundColor: '#E8F4FF',
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  customMenuText: {
    fontSize: 14,
    color: '#666',
  },
  customMenuTextActive: {
    color: '#007AFF',
    fontWeight: '600',
  },
  customMenuCount: {
    fontSize: 11,
    color: '#999',
    backgroundColor: '#eee',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  customSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fafafa',
    gap: 8,
  },
  sectionDot: {
    width: 4,
    height: 16,
    borderRadius: 2,
    backgroundColor: '#007AFF',
  },
  customSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
});
